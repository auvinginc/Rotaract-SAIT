"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, ImageIcon, Plus, X } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { PhotoSlot } from "../../../components/photo-slot";
import type { ImpactInitiative, ImpactLink, ImpactOrganization } from "../../../data/impact";
import { OrganizationLogo } from "./impact-organization";
import styles from "./impact.module.css";

const tones = {
  cranberry: styles.cranberry,
  rose: styles.rose,
  river: styles.river,
  plum: styles.plum,
};

const directoryPageSize = 6;

function SupportLink({ link, primary = false }: { link: ImpactLink; primary?: boolean }) {
  return (
    <a className={primary ? "button button-primary" : styles.supportLink} href={link.url} target="_blank" rel="noopener noreferrer">
      {link.label} <ArrowUpRight size={17} aria-hidden /><span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function InitiativeShowcase({ initiatives, organizations }: { initiatives: ImpactInitiative[]; organizations: ImpactOrganization[] }) {
  const featured = initiatives.filter((initiative) => initiative.featured);
  const showcase = featured.length ? featured : initiatives;
  const [selected, setSelected] = useState(0);
  const [dialogStory, setDialogStory] = useState<ImpactInitiative | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [visibleCount, setVisibleCount] = useState(directoryPageSize);
  const strip = useRef<HTMLUListElement>(null);
  const results = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const previewId = useId();
  const story = showcase[selected] ?? showcase[0];
  if (!story) return <p className={styles.emptyShowcase}>Impact stories will appear here as they are published.</p>;

  const categories = [...new Set(initiatives.map((item) => item.category))];
  const words = query.trim().toLocaleLowerCase("en-CA").split(/\s+/);
  const filtered = initiatives.filter((item) => {
    const searchable = `${item.title} ${item.category} ${item.summary}`.toLocaleLowerCase("en-CA");
    return (!category || item.category === category) && words.every((word) => searchable.includes(word));
  });
  const storyLogo = organizations.find(({ id, logo }) => logo && story.organizationIds.includes(id));
  const dialogLogo = organizations.find(({ id, logo }) => logo && dialogStory?.organizationIds.includes(id));
  const dialogPhotos = dialogStory ? [dialogStory.cover, ...(dialogStory.photos ?? [])].slice(0, 2) : [];
  const supportIsInformational = dialogStory?.support.kind === "information";

  function select(index: number) {
    setSelected(index);
    const list = strip.current;
    const item = list?.children.item(index);
    if (!list || !item) return;

    const listBounds = list.getBoundingClientRect();
    const itemBounds = item.getBoundingClientRect();
    const padding = Number.parseFloat(getComputedStyle(list).paddingInlineStart);
    if (itemBounds.left < listBounds.left + padding - 1 || itemBounds.right > listBounds.right - padding + 1) {
      list.scrollTo({ left: list.scrollLeft + itemBounds.left - listBounds.left - padding });
    }
  }

  function step(direction: number) {
    select((selected + direction + showcase.length) % showcase.length);
  }

  function loadMore() {
    flushSync(() => setVisibleCount((count) => count + directoryPageSize));
    results.current?.children.item(visibleCount)?.querySelector("button")?.focus();
  }

  function open(storyToOpen: ImpactInitiative, button: HTMLButtonElement) {
    const panel = dialog.current;
    if (!panel) return;

    const origin = (button.closest("article") ?? button).getBoundingClientRect();
    const x = origin.left + origin.width / 2 - window.innerWidth / 2;
    const y = origin.top + origin.height / 2 - window.innerHeight / 2;
    panel.style.setProperty("--dialog-origin-x", `${Math.max(-48, Math.min(48, x * .2))}px`);
    panel.style.setProperty("--dialog-origin-y", `${Math.max(-36, Math.min(36, y * .2))}px`);
    opener.current = button;
    flushSync(() => setDialogStory(storyToOpen));
    panel.showModal();
    panel.scrollTop = 0;
  }

  return (
    <>
      <article className={styles.story} id={previewId} aria-label="Featured initiative">
        <p className="sr-only" role="status">{story.title}, {story.category}, initiative {selected + 1} of {showcase.length}</p>
        <div className={styles.storyLead}>
          <div key={story.id} className={`${styles.storyImage} ${tones[story.tone]}`}>
            <PhotoSlot label={story.cover.label} variant={styles.storyPhoto} image={story.cover.image && { ...story.cover.image, sizes: "(max-width: 48rem) 92vw, 880px" }} />
          </div>
          <div className={styles.storyCard}>
            <div key={story.id} className={styles.storyCopy}>
              <div className={styles.storyKicker}>
                <p className={`eyebrow ${styles.storyCategory}`}>{story.category}</p>
                {storyLogo && <OrganizationLogo organization={storyLogo} />}
              </div>
              <h3>{story.title}</h3>
              <p className={styles.storySummary}>{story.summary}</p>
            </div>
            <div className={styles.storyActions}>
              <button type="button" className="button button-primary" aria-haspopup="dialog" onClick={(event) => open(story, event.currentTarget)}>
                Explore our contribution <Plus size={17} aria-hidden />
              </button>
              <SupportLink link={story.support} />
            </div>
          </div>
        </div>
      </article>

      {showcase.length > 1 && (
        <div className={styles.selector}>
          <button className={styles.selectorArrow} type="button" aria-label="Previous initiative" onClick={() => step(-1)}><ChevronLeft size={20} aria-hidden /></button>
          <ul className={styles.filmstrip} ref={strip} aria-label="Choose a featured initiative">
            {showcase.map((item, index) => (
              <li key={item.id}>
                <button className={`${styles.thumbnail} ${tones[item.tone]}`} type="button" aria-controls={previewId} aria-pressed={selected === index} onClick={() => select(index)}>
                  <span className={styles.thumbnailPhoto} aria-hidden="true">
                    {item.cover.image ? (
                      <Image src={`/images/${item.cover.image.name}`} alt="" fill sizes="(max-width: 48rem) 36vw, 260px" />
                    ) : <ImageIcon size={21} strokeWidth={1.3} />}
                  </span>
                  <span className={styles.thumbnailTitle}>{item.title}</span>
                </button>
              </li>
            ))}
          </ul>
          <button className={styles.selectorArrow} type="button" aria-label="Next initiative" onClick={() => step(1)}><ChevronRight size={20} aria-hidden /></button>
        </div>
      )}

      <details className={styles.directory}>
        <summary>Explore all initiatives <Plus size={19} aria-hidden /></summary>
        <div className={styles.directoryFilters}>
          <label>Search initiatives <input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setVisibleCount(directoryPageSize); }} /></label>
          <label><span id={`${previewId}-category-label`}>Category</span><select aria-labelledby={`${previewId}-category-label`} value={category} onChange={(event) => { setCategory(event.target.value); setVisibleCount(directoryPageSize); }}>
            <option value="">All categories</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select></label>
        </div>
        <p className="sr-only" role="status">{filtered.length} {filtered.length === 1 ? "initiative" : "initiatives"} found</p>
        {filtered.length ? (
          <ul className={styles.directoryResults} ref={results}>
            {filtered.slice(0, visibleCount).map((item) => (
              <li key={item.id}>
                <button type="button" aria-haspopup="dialog" onClick={(event) => open(item, event.currentTarget)}>
                  <span><strong>{item.title}</strong><span>{item.category}</span></span>
                  <Plus size={18} aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        ) : <p className={styles.emptySearch}>No initiatives match your search.</p>}
        {visibleCount < filtered.length && (
          <button className={`button button-outline ${styles.loadMore}`} type="button" onClick={loadMore}>
            Load more initiatives
          </button>
        )}
      </details>

      <dialog
        className={styles.initiativeDialog}
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => opener.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className={styles.dialogCard}>
          <div className={styles.dialogHeader}>
            <div>
              <p className="eyebrow">{dialogStory?.category}</p>
              <h3 id={titleId}>{dialogStory?.title}</h3>
              {dialogLogo && <OrganizationLogo organization={dialogLogo} />}
            </div>
            <button type="button" className={styles.dialogClose} aria-label="Close initiative" onClick={() => dialog.current?.close()}>
              <X size={22} aria-hidden />
            </button>
          </div>
          {dialogStory && (
            <>
              <div className={`${styles.dialogPhotos} ${tones[dialogStory.tone]}`} data-paired={dialogPhotos.length === 2}>
                {dialogPhotos.map((photo) => (
                  <PhotoSlot key={photo.label} label={photo.label} variant={styles.dialogPhoto} image={photo.image && { ...photo.image, sizes: "(max-width: 40rem) 85vw, 400px" }} />
                ))}
              </div>
              <div className={styles.dialogCopy}>
                <div><h4>The cause</h4><p>{dialogStory.cause}</p></div>
                <div><h4>Our contribution</h4><p>{dialogStory.contribution}</p></div>
              </div>
              {(dialogStory.metrics?.length ?? 0) > 0 && (
                <dl className={styles.initiativeMetrics}>
                  {dialogStory.metrics?.map((metric) => (
                    <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value.toLocaleString("en-CA")} <span>{metric.period}</span></dd></div>
                  ))}
                </dl>
              )}
              <div className={styles.dialogSupport}>
                <div>
                  <h4>{supportIsInformational ? "Learn more about the cause." : "Make a difference yourself."}</h4>
                  <p>{supportIsInformational ? "Read about the initiative in the district newsletter." : "Find out how you can support this cause directly."}</p>
                </div>
                <SupportLink link={dialogStory.support} primary />
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
