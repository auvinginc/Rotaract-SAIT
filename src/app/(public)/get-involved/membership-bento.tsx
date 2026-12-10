"use client";

import { ArrowLeft, ArrowRight, Award, BriefcaseBusiness, Compass, HandHeart, Lightbulb, Plus, UsersRound } from "lucide-react";
import { useId, useRef, useState, type CSSProperties } from "react";
import type { BenefitIcon, MembershipBenefit } from "../../../data/get-involved";
import styles from "./get-involved.module.css";

const icons = {
  connections: UsersRound,
  leadership: Compass,
  growth: BriefcaseBusiness,
  service: HandHeart,
  mentorship: Lightbulb,
  recognition: Award,
} satisfies Record<BenefitIcon, typeof Award>;

const groupSize = 3;
const wideSlots = [0, 3, 5];

export function MembershipBento({ benefits }: { benefits: MembershipBenefit[] }) {
  const track = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const [current, setCurrent] = useState(0);
  const groups = Array.from({ length: Math.ceil(benefits.length / groupSize) }, (_, index) =>
    benefits.slice(index * groupSize, (index + 1) * groupSize),
  );
  const last = groups.length - 1;

  function showGroup(index: number) {
    const frame = track.current?.children[index];
    if (frame instanceof HTMLElement) {
      track.current?.scrollTo({ left: frame.offsetLeft });
    }
  }

  return (
    <>
      <div
        className={styles.benefitTrack}
        id={trackId}
        ref={track}
        onScroll={(event) => {
          const { clientWidth, scrollLeft } = event.currentTarget;
          if (clientWidth) setCurrent(Math.max(0, Math.min(last, Math.round(scrollLeft / clientWidth))));
        }}
      >
        {groups.map((group, groupIndex) => (
          <div className={styles.benefitGroup} key={group[0].id} data-count={group.length}>
            {group.map((benefit, index) => {
              const position = groupIndex * groupSize + index;
              return (
                <BenefitTile
                  key={benefit.id}
                  benefit={benefit}
                  wide={wideSlots.includes(position % 6)}
                  unpaired={benefits.length % 2 === 1 && position === benefits.length - 1}
                  delay={index * 50}
                />
              );
            })}
          </div>
        ))}
      </div>
      {groups.length > 1 && (
        <div className={styles.benefitControls} role="group" aria-label="Browse membership benefits">
          <p className={styles.benefitPageCount} aria-live="polite">
            <span className="sr-only">Benefits group </span>{current + 1} of {groups.length}
          </p>
          <div className={styles.benefitDots}>
            {groups.map((group, index) => (
              <button
                type="button"
                key={group[0].id}
                aria-label={`Show benefits group ${index + 1}`}
                aria-current={current === index ? "true" : undefined}
                aria-controls={trackId}
                onClick={() => showGroup(index)}
              ><span aria-hidden /></button>
            ))}
          </div>
          <button
            type="button"
            className={styles.benefitNext}
            aria-label={current === last ? "Previous benefits group" : "Next benefits group"}
            aria-controls={trackId}
            onClick={() => showGroup(current === last ? current - 1 : current + 1)}
          >
            {current === last ? <ArrowLeft size={19} aria-hidden /> : <ArrowRight size={19} aria-hidden />}
          </button>
        </div>
      )}
    </>
  );
}

function BenefitTile({ benefit, wide, unpaired, delay }: {
  benefit: MembershipBenefit;
  wide: boolean;
  unpaired: boolean;
  delay: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const descriptionId = useId();
  const Icon = icons[benefit.icon];

  return (
    <article
      className={styles.benefitTile}
      data-tone={benefit.icon}
      data-wide={wide || undefined}
      data-unpaired={unpaired || undefined}
      data-expanded={expanded || undefined}
      style={{ "--tile-delay": `${delay}ms` } as CSSProperties}
      data-involved-reveal
    >
      <div className={styles.benefitInterior}>
        <div className={styles.benefitFace}>
          <Icon className={styles.benefitIcon} strokeWidth={1.35} aria-hidden />
          <div className={styles.benefitCaption}>
            <h3>{benefit.title}</h3>
            {benefit.teaser && <p>{benefit.teaser}</p>}
          </div>
        </div>
        <button
          type="button"
          className={styles.benefitToggle}
          aria-label={`Details for ${benefit.title}`}
          aria-controls={descriptionId}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <span aria-hidden><Plus size={17} strokeWidth={1.65} /></span>
        </button>
        <div className={styles.benefitDetail} id={descriptionId} aria-hidden={!expanded}>
          <p className={styles.benefitDetailTitle} aria-hidden>{benefit.title}</p>
          <p>{benefit.description}</p>
        </div>
      </div>
    </article>
  );
}
