import React from 'react';
import Link from '@docusaurus/Link';
import {isPrivate, MembersOnlyBadge} from '@site/src/components/MembersOnly';
import styles from './styles.module.css';

// Appia organisational structure. Edit the items to change the chart.
const CS = 'https://github.com/appia-foundation/core-specifications';
const spec = (slug) => `${CS}/tree/spec/${slug}/specs/${slug}`;

const SC = {title: 'Steering Committee', note: 'One designee per Steering Member · governs the Project', to: '/docs/governance/overview#steering-committee'};
const MARKETING = {title: 'Marketing Committee', note: 'Reports to the Steering Committee', to: '/docs/governance/working-groups#committees'};
const WG = {title: 'Architecture and Foundational Specifications Working Group', note: 'The single chartered Working Group', to: '/docs/governance/working-groups'};

// The six Core Specification task forces, one per specification (01–06), plus Conformity Assessment.
const TASK_FORCES = [
  {n: '01', title: 'Typology of Objects of Conformity', href: spec('01-objects-of-conformity')},
  {n: '02', title: 'Responsibilities and Interface Agreements', href: spec('02-responsibilities-interface-agreements')},
  {n: '03', title: 'Organizational Risk Management', href: spec('03-organizational-risk-management')},
  {n: '04', title: 'AI System Risk Management', href: spec('04-ai-system-risk-management')},
  {n: '05', title: 'Management System', href: spec('05-management-system')},
  {n: '06', title: 'AI System Technical Requirements', href: spec('06-ai-system-technical-requirements')},
];
const CONFORMITY = {title: 'Conformity Assessment', note: 'Task force', href: 'https://github.com/appia-foundation/TF-Conformity-Assessment'};

const AD_HOC = [
  {title: 'EU AI Act Ad hoc group', note: 'with the Risk Management sub group', to: '/docs/governance/working-groups#ad-hoc-groups'},
  {title: 'Publication Material Ad hoc group', to: '/docs/governance/working-groups#ad-hoc-groups'},
];

function Node({item, kind, num}) {
  const body = (
    <>
      {num && <span className={styles.num}>{num}</span>}
      <span className={styles.ntitle}>{item.title}</span>
      {item.note && <span className={styles.nnote}>{item.note}</span>}
      {item.href && isPrivate(item.href) && <span className={styles.lock}><MembersOnlyBadge /></span>}
    </>
  );
  const cls = `${styles.node} ${styles[kind]}`;
  return item.href ? (
    <a href={item.href} className={cls} target="_blank" rel="noopener noreferrer">{body}</a>
  ) : (
    <Link to={item.to} className={cls}>{body}</Link>
  );
}

export default function OrgChart() {
  return (
    <figure className={styles.chart} aria-label="Appia organisational structure">
      <div className={styles.topRow}>
        <div className={styles.topSpacer} aria-hidden="true" />
        <Node item={SC} kind="sc" />
        <div className={styles.side}>
          <span className={styles.elbow} aria-hidden="true" />
          <Node item={MARKETING} kind="cm" />
        </div>
      </div>
      <div className={styles.connector} aria-hidden="true" />
      <div className={styles.row}><Node item={WG} kind="wg" /></div>
      <div className={styles.connector} aria-hidden="true" />

      <div className={styles.branch}>
        <p className={styles.subhead}>Task forces: six Core Specifications and Conformity Assessment</p>
        <div className={`${styles.row} ${styles.tfRow}`}>
          {TASK_FORCES.map((t) => <Node key={t.n} item={t} kind="tf" num={t.n} />)}
          <Node item={CONFORMITY} kind="tfca" />
        </div>
      </div>

      <p className={styles.subhead}>Ad hoc groups reporting to the Working Group</p>
      <div className={`${styles.row} ${styles.small}`}>
        {AD_HOC.map((g) => <Node key={g.title} item={g} kind="ah" />)}
      </div>

      <figcaption className={styles.legend}>
        <span><i className={styles.kSc} /> Steering Committee</span>
        <span><i className={styles.kCm} /> Committee</span>
        <span><i className={styles.kWg} /> Working Group (chartered)</span>
        <span><i className={styles.kTf} /> Task force</span>
        <span><i className={styles.kAh} /> Ad hoc group</span>
      </figcaption>
    </figure>
  );
}
