import { ArrowUpRight } from "lucide-react";
import { PhotoSlot } from "../../../../components/photo-slot";
import { orderYearbookItems, type YearbookMemory, type YearbookPhoto } from "../../../../data/club-life-yearbook";
import styles from "./yearbook.module.css";

export function YearbookImage({ photo, className = "", sizes = "(max-width: 46rem) 85vw, 440px" }: {
  photo: YearbookPhoto;
  className?: string;
  sizes?: string;
}) {
  const tone = photo.tone === "neutral" ? "tone-1" : photo.tone === "plum" ? styles.plumPhoto : "";
  return <PhotoSlot label={photo.label} variant={`${styles.photo} ${tone} ${className}`} image={photo.image && { ...photo.image, sizes }} />;
}

type AlbumOpener = (memory: YearbookMemory, photoId?: string) => void;

export function BookPage({ memory, page, onAlbum }: {
  memory: YearbookMemory;
  page: number;
  onAlbum?: AlbumOpener;
}) {
  const first = page % 2 === 0;
  const photos = orderYearbookItems(memory.photos);
  const text = (
    <header className={styles.story}>
      {(memory.category || memory.date) && <p className={styles.category}>{[memory.category, memory.date].filter(Boolean).join(" · ")}</p>}
      <h3>{memory.title}</h3>
      <p>{memory.description}</p>
    </header>
  );

  function plate(photo: YearbookPhoto | undefined) {
    if (!photo) return null;
    const image = <YearbookImage photo={photo} />;
    return (
      <figure key={photo.id} className={styles.plate}>
        {onAlbum ? (
          <button type="button" className={styles.photoButton} onClick={() => onAlbum(memory, photo.id)} aria-label={`View ${photo.label} in the album`}>
            {image}
          </button>
        ) : image}
        {photo.caption && <figcaption>{photo.caption}</figcaption>}
      </figure>
    );
  }

  let content;
  if (memory.layout === "contact-sheet") {
    content = first ? <>{text}<div className={styles.contactLead}>{plate(photos[0])}</div></>
      : <div className={styles.contactGrid}>{photos.slice(1, 4).map(plate)}</div>;
  } else if (memory.layout === "portrait" || memory.layout === "captioned") {
    content = first ? <>{text}{plate(photos[1])}</> : plate(photos[0]);
  } else {
    content = first ? plate(photos[0]) : <>{text}{plate(photos[1])}</>;
  }

  const leadPhoto = memory.layout === "feature" || memory.layout === "full-photo";
  const showAlbum = first !== leadPhoto;
  return (
    <div className={`${styles.page} ${styles[memory.layout]}`} data-side={first ? "left" : "right"}>
      <div className={styles.pageContent}>{content}</div>
      <footer className={styles.pageFoot}>
        <span className={styles.pageNumber}>{String(page + 1).padStart(2, "0")}</span>
        {showAlbum && photos.length > 0 && (onAlbum ? (
          <button type="button" className={styles.albumLink} onClick={() => onAlbum(memory)}>
            View album <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        ) : <span className={styles.albumLink}>View album <ArrowUpRight size={14} aria-hidden="true" /></span>)}
      </footer>
    </div>
  );
}
