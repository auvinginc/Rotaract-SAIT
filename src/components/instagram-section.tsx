import { Instagram } from "lucide-react";
import { instagramUrl } from "../data/club";
import { getInstagramPosts } from "../lib/instagram";
import { InstagramGallery } from "./instagram-gallery";
import styles from "./instagram-section.module.css";

function ProfilePreview() {
  return (
    <div className={styles.profile}>
      <div className={styles.profileIcon}><Instagram size={26} aria-hidden="true" /></div>
      <div>
        <h3>@rotaractsait</h3>
        <p>See the latest posts and Reels on our Instagram profile.</p>
      </div>
    </div>
  );
}

export async function InstagramSection() {
  // Choose the compact fallback or gallery before the page has a scrollable layout.
  const posts = await getInstagramPosts();
  return (
    <section className={styles.section} id="instagram" aria-labelledby="instagram-title">
      <div className="shell">
        <div className={styles.intro}>
          <div>
            <p className="eyebrow">On Instagram</p>
            <h2 id="instagram-title">Life, <em>lately.</em></h2>
            <p className={styles.description}>See what we’ve been up to, from volunteering in Calgary to time together on campus.</p>
          </div>
          <a className={`button button-outline ${styles.follow}`} href={instagramUrl} target="_blank" rel="noopener noreferrer">
            <Instagram size={18} aria-hidden="true" /> Follow Us on Instagram
          </a>
        </div>
        {posts.length ? <InstagramGallery posts={posts} /> : <ProfilePreview />}
      </div>
    </section>
  );
}
