import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, FileText, Globe, Images, UsersRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { requireLocalWorkspace } from "../../lib/admin/access";
import { readAdminOverview } from "../../lib/admin/overview";
import { Panel, Stat } from "./admin-ui";
import { adminHref, publicPages } from "./sections";
import styles from "./admin.module.css";

const quickActions = [
  { label: "Review executive profiles", icon: UsersRound, href: "/admin/about" },
  { label: "Open the event workspace", icon: CalendarDays, href: "/admin/events" },
  { label: "Browse site assets", icon: Images, href: "/admin/media" },
  { label: "Review club resources", icon: BookOpen, href: "/admin/resources" },
];

export default async function AdminOverview() {
  const workspace = await requireLocalWorkspace();
  const overview = await readAdminOverview();
  return (
    <>
      <header className={styles.pageHeader}>
        <h1>Welcome, {workspace.clubName}.</h1>
        <p>Review what’s published and see what still needs attention.</p>
      </header>

      <dl className={styles.stats} aria-label="Website summary">
        <Stat label="Published pages" value={publicPages.length} description="Public website routes" icon={FileText} />
        <Stat label="Executive profiles" value={overview.executives} description="Visible on About Us" icon={UsersRound} />
        <Stat label="Upcoming events" value={overview.upcomingEvents} description={overview.exampleEvents ? `${overview.exampleEvents} local examples excluded` : "Confirmed published events"} icon={CalendarDays} />
        <Stat label="Media files" value={overview.media.total} description={`${overview.media.images} images · ${overview.media.videos} video · ${overview.media.documents} PDFs`} icon={Images} />
      </dl>

      <div className={styles.overviewGrid}>
        <section className={styles.previewPanel} aria-labelledby="website-preview-title">
          <div className={styles.previewCopy}>
            <span className={styles.glyph}><Globe size={18} strokeWidth={1.75} aria-hidden /></span>
            <h2 id="website-preview-title">Website preview</h2>
            <p>Open the public site as visitors see it.</p>
            <a className={styles.primaryLink} href="/" target="_blank" rel="noopener noreferrer">View public website <ArrowUpRight size={16} aria-hidden /></a>
          </div>
          <div className={styles.previewImage}>
            <Image src="/images/club-life/outdoor-gathering.webp" alt="Rotaract SAIT members together outdoors" fill sizes="(min-width: 70rem) 275px, (min-width: 32rem) 34vw, 85vw" />
          </div>
        </section>
        <Panel title="Quick actions">
          <ul className={styles.rows}>
            {quickActions.map(({ label, icon: Icon, href }) => (
              <li key={href}><Link href={href}><Icon size={17} strokeWidth={1.7} aria-hidden /><span>{label}</span><ArrowRight size={15} aria-hidden /></Link></li>
            ))}
          </ul>
        </Panel>

        <Panel title="Published content">
          <ul className={styles.pages}>
            {publicPages.map(({ href, label }) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={14} aria-hidden /></a></li>)}
          </ul>
          <p className={styles.panelNote}>{overview.publishedResources} published resources · {overview.publishedEditions} published yearbook {overview.publishedEditions === 1 ? "edition" : "editions"}</p>
        </Panel>
        <Panel title="Draft content">
          {overview.drafts.length > 0 ? (
            <ul className={styles.rows}>
              {overview.drafts.map(({ id, label, count }) => (
                <li key={id}><Link href={adminHref(id)}><span>{label}</span><strong>{count}</strong><ArrowRight size={15} aria-hidden /></Link></li>
              ))}
            </ul>
          ) : <p className={styles.panelNote}>There are no drafts in the current content records.</p>}
        </Panel>
        <div className={styles.activityPanel}>
          <Panel title="Recent activity" action={<Link className={styles.quietLink} href="/admin/activity">Activity history <ArrowRight size={14} aria-hidden /></Link>}>
            <p className={styles.panelNote}>No publishing activity is recorded. Activity will appear here when the editing and revision system is connected.</p>
          </Panel>
        </div>
      </div>
    </>
  );
}
