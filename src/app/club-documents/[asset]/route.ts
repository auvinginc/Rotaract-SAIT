import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { visibleClubResources } from "../../../data/club-resources";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return visibleClubResources().flatMap(({ file, cover }) => [
    { asset: file },
    { asset: cover.file },
  ]);
}

export async function GET(_: Request, { params }: { params: Promise<{ asset: string }> }) {
  const { asset } = await params;
  const resource = visibleClubResources().find(({ file, cover }) => asset === file || asset === cover.file);
  if (!resource) return new Response(null, { status: 404 });

  const content = await readFile(join(process.cwd(), "src/content/club-library", asset));
  return new Response(new Uint8Array(content), {
    headers: {
      "Content-Type": asset === resource.file ? "application/pdf" : "image/webp",
    },
  });
}
