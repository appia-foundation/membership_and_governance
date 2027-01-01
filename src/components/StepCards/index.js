import React, {Children, isValidElement, useCallback, useEffect, useRef, useState} from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {ROLES, progressHue} from '@site/src/components/Visual';
import v from '@site/src/components/Visual/styles.module.css';
import styles from './styles.module.css';

/**
 * A row of numbered step boxes. Selecting a box opens a card with that step's full instructions
 * over the page; a click outside, Esc or the close button closes it. Links to #<id> open the card too.
 *
 *   <StepCards label="...">
 *     <StepCard id="register" title="Register" role="org" who="Each participant" text="Short line">
 *       Markdown content for the card
 *     </StepCard>
 *   </StepCards>
 */
export function StepCard({children}) {
  return <>{children}</>;
}

function Panel({steps, i, onClose, onGo}) {
  const s = steps[i];
  const panel = useRef(null);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && i < steps.length - 1) onGo(i + 1);
      if (e.key === 'ArrowLeft' && i > 0) onGo(i - 1);
    };
    document.addEventListener('keydown', onKey);
    panel.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [i, steps.length, onClose, onGo]);
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="step-card-title"
        tabIndex={-1}
        className={styles.panel}
        style={{'--h': progressHue(i, steps.length)}}
        onClick={(e) => e.stopPropagation()}>
        <div className={styles.head}>
          <span className={styles.num}>{i + 1}</span>
          <span className={styles.titles}>
            <span className={styles.kicker}>Step {i + 1} of {steps.length}</span>
            <span id="step-card-title" className={styles.title}>{s.title}</span>
            {s.role && (
              <span className={v.role} style={{'--rc': ROLES[s.role].color}}><i />{s.who || ROLES[s.role].label}</span>
            )}
          </span>
          <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>×</button>
        </div>
        <div className={`markdown ${styles.body}`}>{s.body}</div>
        <div className={styles.nav}>
          <button type="button" disabled={i === 0} onClick={() => onGo(i - 1)}>← Previous step</button>
          <button type="button" disabled={i === steps.length - 1} onClick={() => onGo(i + 1)}>Next step →</button>
        </div>
      </div>
    </div>
  );
}

export default function StepCards({label, children}) {
  const steps = Children.toArray(children)
    .filter((c) => isValidElement(c))
    .map((c) => ({...c.props, body: c.props.children}));
  const [active, setActive] = useState(null);
  const links = useBrokenLinks();
  steps.forEach((s) => s.id && links.collectAnchor(s.id));

  // Open the card named in the address (#id), on load and when the hash changes.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const i = steps.findIndex((s) => s.id === id);
      if (i >= 0) setActive(i);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const close = useCallback(() => {
    setActive(null);
    if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
  }, []);

  return (
    <div className={v.flowWrap}>
      <ol className={v.flow} aria-label={label || 'Steps'}>
        {steps.map((s, i) => (
          <li key={s.title} id={s.id} className={`${v.fstep} ${styles.anchor}`}
              style={{'--h': progressHue(i, steps.length), '--hn': progressHue(i + 1, steps.length)}}>
            <button type="button" className={`${v.flink} ${styles.box}`} onClick={() => setActive(i)} aria-haspopup="dialog">
              <span className={v.num}>{i + 1}</span>
              <span className={v.ftitle}>{s.title}</span>
              {s.role && <span className={v.role} style={{'--rc': ROLES[s.role].color}}><i />{s.who || ROLES[s.role].label}</span>}
              {s.text && <span className={v.ftext}>{s.text}</span>}
              <span className={styles.open}>View instructions →</span>
            </button>
          </li>
        ))}
      </ol>
      <p className={styles.hint}>Select a step to see its instructions.</p>
      {active !== null && <Panel steps={steps} i={active} onClose={close} onGo={setActive} />}
    </div>
  );
}
