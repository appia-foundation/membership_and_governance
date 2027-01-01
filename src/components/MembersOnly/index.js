import React from 'react';
import Link from '@docusaurus/Link';
import Admonition from '@theme/Admonition';
import styles from './styles.module.css';

// Appia GitHub locations that only registered participants from member organisations can open.
// Any link to one of these gets a "Members only" badge automatically. Add new private repositories here.
const PRIVATE = [
  'github.com/appia-foundation/core-specifications',
  'github.com/appia-foundation/tf-conformity-assessment',
  'github.com/appia-foundation/demo_repository',
  'github.com/orgs/appia-foundation/projects',
];

export function isPrivate(href = '') {
  const h = href.toLowerCase();
  return PRIVATE.some((p) => h.includes(p));
}

const TIP = 'Private repository: open only to registered participants from Appia member organisations. Others will see a GitHub "page not found" message.';

export function MembersOnlyBadge() {
  return (
    <span className={styles.badge} title={TIP}>
      <span aria-hidden="true">🔒</span> Members only
    </span>
  );
}

// A note for pages that link to private repositories.
export function MembersOnlyNote() {
  return (
    <Admonition type="note" title="🔒 Members-only links">
      Links marked <MembersOnlyBadge /> go to private GitHub repositories. They open only for registered
      participants from Appia member organisations; anyone else will see a GitHub "page not found" message.
      To get access, your organisation joins Appia and you{' '}
      <Link to="/docs/onboarding/after-joining">register</Link>.
    </Admonition>
  );
}
