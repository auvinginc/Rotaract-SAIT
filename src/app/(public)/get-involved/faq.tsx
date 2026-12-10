"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Fragment, useId, useState, type CSSProperties } from "react";
import type { MembershipFaq } from "../../../data/get-involved";
import styles from "./get-involved.module.css";

export function MembershipQuestions({ questions }: { questions: MembershipFaq[] }) {
  const id = useId();
  const [selected, setSelected] = useState(questions[0].id);

  return (
    <div className={styles.questions} style={{ "--question-count": questions.length } as CSSProperties} data-involved-reveal>
      {questions.map(({ id: questionId, question, answer, status }) => {
        const active = selected === questionId;
        const headingId = `${id}-${questionId}-question`;
        const answerId = `${id}-${questionId}-answer`;

        return (
          <Fragment key={questionId}>
            <button
              id={headingId}
              className={styles.question}
              type="button"
              aria-expanded={active}
              aria-controls={answerId}
              aria-disabled={active || undefined}
              onClick={() => setSelected(questionId)}
            >
              {question}
              <ArrowUpRight size={18} aria-hidden />
            </button>
            <div id={answerId} className={styles.answer} role="region" aria-labelledby={headingId} hidden={!active}>
              {active && (
                <div className={styles.answerContent}>
                  <MessageCircle className={styles.answerIcon} size={25} strokeWidth={1.5} aria-hidden />
                  <h3>{question}</h3>
                  {status === "draft" && <p className={styles.draftLabel}>Development placeholder</p>}
                  <p>{answer}</p>
                </div>
              )}
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
