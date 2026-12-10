import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { requireLocalWorkspace } from "../../../lib/admin/access";
import { Panel } from "../admin-ui";
import { editorAreas, getAdminSection } from "../sections";
import styles from "../admin.module.css";

export default async function AdminSection({ params }: { params: Promise<{ section: string }> }) {
  await requireLocalWorkspace();
  const { section } = await params;
  const item = getAdminSection(section);
  if (!item || !Object.hasOwn(editorAreas, section)) notFound();
  const area = editorAreas[section as keyof typeof editorAreas];
  return (
    <>
      <header className={styles.pageHeader}>
        <h1>{item.label}</h1>
        <p>{area.description}</p>
      </header>
      <Panel title="Workspace status">
        <p className={styles.panelNote}>Management tools for this area will be added in a later phase.</p>
        {"preview" in area && (
          <a className={`${styles.quietLink} ${styles.sectionPreview}`} href={area.preview} target="_blank" rel="noopener noreferrer">
            View public section <ArrowUpRight size={16} aria-hidden />
          </a>
        )}
      </Panel>
    </>
  );
}
