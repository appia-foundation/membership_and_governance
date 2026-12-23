import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// Appia organisational structure. Edit the items to change the chart.
const TOP = {title: 'Steering Committee', note: 'One designee per Steering Member · governs the Project', to: '/docs/governance/overview#steering-committee'};
const WG = {title: 'Architecture and Foundational Specifications Working Group', note: 'Chartered · architecture and foundational specifications', to: '/docs/governance/working-groups'};
// Groups members can join through the registration form. Their formal status is TO CONFIRM.
const GROUPS = [
  {title: 'Marketing Committee', to: '/docs/governance/working-groups#other-groups'},
  {title: 'EU AI Act Ad hoc group', note: 'with the Risk Management sub group', to: '/docs/governance/working-groups#other-groups'},
  {title: 'Publication Material Ad hoc group', to: '/docs/governance/working-groups#other-groups'},
];

function Node({item, kind}) {
  return (
    <Link to={item.to} className={`${styles.node} ${styles[kind]}`}>
      <span className={styles.ntitle}>{item.title}</span>
      {item.note && <span className={styles.nnote}>{item.note}</span>}
    </Link>
  );
}

export default function OrgChart() {
  return (
    <figure className={styles.chart} aria-label="Appia organisational structure">
      <div className={styles.row}><Node item={TOP} kind="sc" /></div>
      <div className={styles.connector} aria-hidden="true" />
      <div className={styles.row}><Node item={WG} kind="wg" /></div>
      <p className={styles.subhead}>Committees and ad hoc groups</p>
      <div className={`${styles.row} ${styles.small}`}>
        {GROUPS.map((g) => <Node key={g.title} item={g} kind="fg" />)}
      </div>
      <figcaption className={styles.legend}>
        <span><i className={styles.kSc} /> Governing body</span>
        <span><i className={styles.kWg} /> Working Group (chartered)</span>
        <span><i className={styles.kFg} /> Committee or ad hoc group</span>
      </figcaption>
    </figure>
  );
}
