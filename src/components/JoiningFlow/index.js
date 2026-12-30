import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {ACTORS, STEPS, STAGES} from './steps';
import styles from './styles.module.css';
import {progressHue} from '../Visual';

// Desktop grid position of each step (snaking left-right, right-left, left-right).
const POS = [[1,1],[1,3],[1,5],[3,5],[3,3],[3,1],[5,1],[5,3],[5,5]];
const ARROWS = [
  {r:1,c:2,t:'→'},{r:1,c:4,t:'→'},{r:2,c:5,t:'↓'},
  {r:3,c:4,t:'←'},{r:3,c:2,t:'←'},{r:4,c:1,t:'↓'},
  {r:5,c:2,t:'→'},{r:5,c:4,t:'→'},
];

function Diagram({filter, onPick}) {
  return (
    <div className={styles.diagram} role="group" aria-label="Joining process diagram">
      {STEPS.map((s, i) => {
        const dim = filter !== 'all' && filter !== s.actor;
        return (
          <button
            key={s.title}
            type="button"
            data-actor={s.actor}
            className={clsx(styles.dnode, dim && styles.dim)}
            style={{'--r': POS[i][0], '--c': POS[i][1], '--h': progressHue(i, STEPS.length)}}
            onClick={() => onPick(i)}>
            <span className={styles.dnum}>{i + 1}</span>
            <span className={styles.dtitle}>{s.title}</span>
            <span className={styles.dwho}><span className={styles.dot} />{ACTORS[s.actor].label}</span>
          </button>
        );
      })}
      {ARROWS.map((a) => (
        <span key={`${a.r}-${a.c}`} className={styles.darrow} style={{'--r': a.r, '--c': a.c}} aria-hidden="true">{a.t}</span>
      ))}
    </div>
  );
}

// Details for one step, shown over the page. Closes on a click outside, Esc or the close button.
function StepPanel({i, onClose, onGo}) {
  const s = STEPS[i];
  const actor = ACTORS[s.actor];
  const panel = useRef(null);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && i < STEPS.length - 1) onGo(i + 1);
      if (e.key === 'ArrowLeft' && i > 0) onGo(i - 1);
    };
    document.addEventListener('keydown', onKey);
    panel.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [i, onClose, onGo]);
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="step-panel-title"
        tabIndex={-1}
        data-actor={s.actor}
        className={styles.panel}
        style={{'--h': progressHue(i, STEPS.length)}}
        onClick={(e) => e.stopPropagation()}>
        <div className={styles.panelHead}>
          <span className={styles.panelNum}>{i + 1}</span>
          <span className={styles.titleBlock}>
            <span className={styles.stage}>Step {i + 1} of {STEPS.length} · Stage {s.stage} · {STAGES[s.stage]}</span>
            <span id="step-panel-title" className={styles.stepTitle}>{s.title}</span>
            <span className={styles.summary}>{s.summary}</span>
          </span>
          <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>×</button>
        </div>
        <span className={styles.badge}><span className={styles.dot} />{actor.label}</span>
        <p className={styles.todoLabel}>What happens</p>
        <ul className={styles.todo}>
          {s.todo.map((t) => <li key={t}>{t}</li>)}
        </ul>
        {s.links.length > 0 && (
          <div className={styles.links}>
            {s.links.map((l) => (
              <Link key={l.to} className={styles.linkBtn} to={l.to} onClick={onClose}>{l.label} →</Link>
            ))}
          </div>
        )}
        <div className={styles.panelNav}>
          <button type="button" disabled={i === 0} onClick={() => onGo(i - 1)}>← Previous step</button>
          <button type="button" disabled={i === STEPS.length - 1} onClick={() => onGo(i + 1)}>Next step →</button>
        </div>
      </div>
    </div>
  );
}

export default function JoiningFlow() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState('all');

  return (
    <section id="how-joining-works" className={styles.flow}>
      <div className="container">
        <h2 className={styles.heading}>How joining works</h2>
        <p className={styles.lede}>
          Nine steps in three stages: <strong>before you join</strong>, <strong>joining</strong> (apply and sign) and <strong>onboarding</strong>.
          Select a step to see what happens, or pick a role to highlight its steps.
        </p>

        <div className={styles.controls}>
          <div className={styles.chips} role="group" aria-label="Filter by role">
            <button
              type="button"
              className={clsx(styles.chip, filter === 'all' && styles.chipActive)}
              onClick={() => setFilter('all')}>
              Everyone
            </button>
            {Object.entries(ACTORS).map(([key, a]) => (
              <button
                key={key}
                type="button"
                data-actor={key}
                className={clsx(styles.chip, styles.actorChip, filter === key && styles.chipActive)}
                aria-pressed={filter === key}
                onClick={() => setFilter(filter === key ? 'all' : key)}>
                <span className={styles.dot} />
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.progressBar} aria-hidden="true"><span>1 · Before you join</span><span>2 · Joining: apply and sign</span><span>3 · Onboarding</span></div>
        <Diagram filter={filter} onPick={setActive} />
        {active !== null && <StepPanel i={active} onClose={() => setActive(null)} onGo={setActive} />}

        <p className={styles.footnote}>
          Questions at any step: contact the <a href="https://appiafoundation.org/" target="_blank" rel="noopener noreferrer">Appia team</a> (TO CONFIRM contact address). Timings depend mostly on your organisation's internal review.
        </p>
      </div>
    </section>
  );
}
