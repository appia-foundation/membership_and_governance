import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// One tile per PDF page of the Appia Membership Agreement Package.
// action: sign | read | join | nonmember | inactive
export const PAGES = [
  {pdf: 1, doc: 'Package instructions', page: '1 of 1', action: 'read', to: '#p1'},
  {pdf: 2, doc: 'Membership Agreement', page: '1 of 1', action: 'sign', note: 'Areas ① ②: every member', to: '#signature-page'},
  {pdf: 3, doc: 'Project Charter', page: '1 of 7', action: 'read', to: '#p3-9'},
  {pdf: 4, doc: 'Project Charter', page: '2 of 7', action: 'read', to: '#p3-9'},
  {pdf: 5, doc: 'Project Charter', page: '3 of 7', action: 'read', to: '#p3-9'},
  {pdf: 6, doc: 'Project Charter', page: '4 of 7', action: 'read', to: '#p3-9'},
  {pdf: 7, doc: 'Project Charter', page: '5 of 7', action: 'read', to: '#p3-9'},
  {pdf: 8, doc: 'Project Charter', page: '6 of 7', action: 'read', to: '#p3-9'},
  {pdf: 9, doc: 'Project Charter', page: '7 of 7', action: 'read', to: '#p3-9'},
  {pdf: 10, doc: 'Architecture WG Charter', page: '1 of 3', action: 'join', to: '#p10-12'},
  {pdf: 11, doc: 'Architecture WG Charter', page: '2 of 3', action: 'join', to: '#p10-12'},
  {pdf: 12, doc: 'Architecture WG Charter', page: '3 of 3', action: 'join', to: '#p10-12'},
  {pdf: 13, doc: 'Appendix A', page: '1 of 3', action: 'join', to: '#p13-20'},
  {pdf: 14, doc: 'Appendix A', page: '2 of 3', action: 'join', to: '#p13-20'},
  {pdf: 15, doc: 'Appendix A', page: '3 of 3', action: 'join', to: '#p13-20'},
  {pdf: 16, doc: 'Appendix B', page: '1 of 5', action: 'join', to: '#p13-20'},
  {pdf: 17, doc: 'Appendix B', page: '2 of 5', action: 'join', to: '#p13-20'},
  {pdf: 18, doc: 'Appendix B', page: '3 of 5', action: 'join', to: '#p13-20'},
  {pdf: 19, doc: 'Appendix B', page: '4 of 5', action: 'join', to: '#p13-20'},
  {pdf: 20, doc: 'Appendix B', page: '5 of 5', action: 'join', to: '#p13-20'},
  {pdf: 21, doc: 'Appendix C', page: '1 of 1', action: 'nonmember', to: '#p21'},
  {pdf: 22, doc: 'Appendix D', page: '1 of 4', action: 'inactive', to: '#p22-25'},
  {pdf: 23, doc: 'Appendix D', page: '2 of 4', action: 'inactive', to: '#p22-25'},
  {pdf: 24, doc: 'Appendix D', page: '3 of 4', action: 'inactive', to: '#p22-25'},
  {pdf: 25, doc: 'Appendix D', page: '4 of 4', action: 'inactive', to: '#p22-25'},
  {pdf: 26, doc: 'Sponsorship Agreement', page: '1 of 2', action: 'read', to: '#p26-27'},
  {pdf: 27, doc: 'Sponsorship Agreement', page: '2 of 2', action: 'sign', note: 'Area ③', to: '#p26-27'},
];

const LEGEND = [
  ['sign', '✍️ Sign (areas 1–3)'],
  ['read', '📖 Read: binds you on signing'],
  ['join', '🔗 Binds you when you Join a Working Group'],
  ['nonmember', '👤 Non-members only'],
  ['inactive', '⏸ Not used by Appia\'s Working Group'],
];

export default function PageMap() {
  return (
    <figure className={styles.wrap} aria-label="Membership Agreement page map">
      <div className={styles.grid}>
        {PAGES.map((p) => (
          <Link key={p.pdf} to={p.to} className={`${styles.tile} ${styles[p.action]}`}>
            <span className={styles.pdf}>p.{p.pdf}</span>
            <span className={styles.doc}>{p.doc}</span>
            <span className={styles.page}>{p.page}</span>
            {p.note && <span className={styles.note}>{p.note}</span>}
          </Link>
        ))}
      </div>
      <figcaption className={styles.legend}>
        {LEGEND.map(([k, l]) => <span key={k}><i className={styles[k]} />{l}</span>)}
      </figcaption>
    </figure>
  );
}
