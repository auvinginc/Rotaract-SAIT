import "server-only";
import { connection } from "next/server";
import { instagramFeed, type InstagramPost } from "../data/instagram";

const refreshInterval = 15 * 60_000;
const retryInterval = 2 * 60_000;
const maximumAge = 2 * 60 * 60_000;
const transientCodes = new Set([1, 2, 4, 17, 32, 613, 80002]);
const mediaFields = "id,caption,media_type,media_url,permalink,thumbnail_url,timestamp";

type MetaMedia = {
  id: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  permalink?: string;
  thumbnail_url?: string;
  timestamp?: string;
};

let snapshot: { posts: InstagramPost[]; refreshedAt: number } | undefined;
let refreshAfter = 0;
let pendingRefresh: Promise<void> | undefined;

function parsePermalink(value: unknown) {
  const url = typeof value === "string" ? URL.parse(value) : null;
  if (!url || url.protocol !== "https:" || url.username || url.password || !["www.instagram.com", "instagram.com"].includes(url.host)) {
    return;
  }

  const match = url.pathname.match(/^(?:\/[A-Za-z0-9._]+)?\/(p|reel|tv)\/([A-Za-z0-9_-]+)\/?$/);
  if (!match) return;

  const [, path, shortcode] = match;
  return { shortcode, path, url: `https://www.instagram.com/${path}/${shortcode}/` };
}

function metaMediaUrl(value: unknown) {
  const url = typeof value === "string" ? URL.parse(value) : null;
  if (!url || url.protocol !== "https:" || url.username || url.password || url.port) return;
  if (url.hostname.endsWith(".cdninstagram.com") || url.hostname.endsWith(".fbcdn.net")) {
    return url.href;
  }
}

function selectPosts(posts: InstagramPost[]) {
  const excluded = new Set(instagramFeed.excluded.map((value) => parsePermalink(value)?.shortcode ?? value));
  return posts.filter((post) => {
    const shortcode = parsePermalink(post.url)?.shortcode;
    if (!shortcode || excluded.has(shortcode) || !post.thumbnail) return false;
    excluded.add(shortcode);
    return true;
  }).slice(0, Math.min(4, Math.max(1, Math.trunc(instagramFeed.limit))));
}

function curatedPosts(): InstagramPost[] {
  return instagramFeed.curated.flatMap((post) => {
    const link = parsePermalink(post.url);
    if (!link) return [];

    return [{
      ...post,
      url: link.url,
      kind: post.kind ?? (link.path === "reel" ? "reel" : "post"),
      thumbnail: /^\/images\/[A-Za-z0-9/_-]+\.(avif|webp|jpe?g|png)$/i.test(post.thumbnail ?? "")
        ? post.thumbnail
        : undefined,
      video: /^\/videos\/[A-Za-z0-9/_-]+\.(mp4|webm)$/i.test(post.video ?? "")
        ? post.video
        : undefined,
    }];
  });
}

function fromMeta(item: MetaMedia): InstagramPost | undefined {
  const link = parsePermalink(item.permalink);
  if (!link || !["IMAGE", "CAROUSEL_ALBUM", "VIDEO"].includes(item.media_type ?? "")) return;

  const isVideo = item.media_type === "VIDEO";
  let kind: InstagramPost["kind"] = "photo";
  if (item.media_type === "CAROUSEL_ALBUM") kind = "carousel";
  if (isVideo) kind = link.path === "reel" ? "reel" : "video";

  return {
    url: link.url,
    kind,
    caption: typeof item.caption === "string" ? item.caption.trim().slice(0, 180) : undefined,
    published: item.timestamp,
    thumbnail: metaMediaUrl(isVideo ? item.thumbnail_url : item.media_url),
    video: isVideo ? metaMediaUrl(item.media_url) : undefined,
  };
}

async function refresh(userId: string, token: string) {
  try {
    const endpoint = new URL(`https://graph.instagram.com/v26.0/${userId}/media`);
    endpoint.search = new URLSearchParams({ fields: mediaFields, limit: "25", access_token: token }).toString();
    const response = await fetch(endpoint, {
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(3_000),
    });
    const payload: { data?: MetaMedia[]; error?: { code?: number; is_transient?: boolean } } | null =
      await response.json().catch(() => null);

    if (!response.ok || payload?.error || !Array.isArray(payload?.data)) {
      const code = payload?.error?.code;
      const transient = response.status === 429 || response.status >= 500 ||
        payload?.error?.is_transient || (code !== undefined && transientCodes.has(code));
      if (!transient && (response.status >= 400 || payload?.error)) snapshot = undefined;
      refreshAfter = Date.now() + retryInterval;
      return;
    }

    const posts = payload.data
      .filter((item) => item && typeof item.id === "string")
      .sort((a, b) => (Date.parse(b.timestamp ?? "") || 0) - (Date.parse(a.timestamp ?? "") || 0))
      .flatMap((item) => fromMeta(item) ?? []);
    const refreshedAt = Date.now();
    snapshot = { posts, refreshedAt };
    refreshAfter = refreshedAt + refreshInterval;
  } catch {
    refreshAfter = Date.now() + retryInterval;
  }
}

export async function getInstagramPosts() {
  const userId = process.env.INSTAGRAM_USER_ID?.trim();
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (instagramFeed.mode === "manual" || !userId || !/^\d+$/.test(userId) || !token) {
    return selectPosts(curatedPosts());
  }

  // Render the connected feed at request time so a full-page cache cannot extend media retention.
  await connection();
  if (Date.now() >= refreshAfter) {
    pendingRefresh ??= refresh(userId, token).finally(() => { pendingRefresh = undefined; });
    await pendingRefresh;
  }

  if (!snapshot || Date.now() - snapshot.refreshedAt >= maximumAge) {
    snapshot = undefined;
    return [];
  }

  const localMedia = new Map(curatedPosts().map((post) => [parsePermalink(post.url)?.shortcode, post]));
  return selectPosts(snapshot.posts.map((post) => {
    const local = localMedia.get(parsePermalink(post.url)?.shortcode);
    if (!local) return post;

    return {
      ...post,
      thumbnail: local.thumbnail ?? post.thumbnail,
      alt: local.alt,
      video: post.video ?? local.video,
    };
  }));
}
