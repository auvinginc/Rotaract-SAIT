import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { visibleClubResources } from "../../../data/club-resources";
import { getInvolvedContent } from "../../../data/get-involved";
import styles from "./get-involved.module.css";

export function ClubLibrary() {
  const { resources: copy } = getInvolvedContent;
  const resources = visibleClubResources();
  if (!resources.length) return null;

  return (
    <section id="resources" className={`shell ${styles.resources}`} aria-labelledby="resources-title">
      <div className={`${styles.sectionTitle} ${styles.resourcesTitle}`} data-involved-reveal>
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="resources-title">{copy.heading} <em>{copy.accent}</em></h2>
        <p>{copy.description}</p>
      </div>
      <ul className={styles.publications}>
        {resources.map(({ id, title, description, file, cover, fileType, pageCount, status }, index) => {
          const pdfUrl = `/club-documents/${file}`;
          return (
            <li key={id} className={styles.publication} style={{ "--item-delay": `${index % 3 * 65}ms` } as CSSProperties} data-involved-reveal>
              <div className={styles.publicationCover}>
                <Image src={`/club-documents/${cover.file}`} alt="" width={cover.width} height={cover.height} unoptimized />
              </div>
              <div className={styles.publicationInfo}>
                <p className={styles.publicationMeta}>{fileType} <span aria-hidden>·</span> {pageCount} {pageCount === 1 ? "page" : "pages"}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                {status === "draft" && <p className={styles.resourceDraft}>Preview copy. An updated edition is needed before launch.</p>}
              </div>
              <div className={styles.publicationActions}>
                <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
                  View PDF <ArrowUpRight size={15} aria-hidden />
                  <span className="sr-only"> of {title} (opens in a new tab)</span>
                </a>
                <a href={pdfUrl} download={file}>
                  Download <ArrowDownToLine size={15} aria-hidden />
                  <span className="sr-only"> {title} (PDF)</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
