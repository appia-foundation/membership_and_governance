import React from 'react';
import Link from '@docusaurus/Link';
import {isPrivate, MembersOnlyBadge} from '@site/src/components/MembersOnly';

// Links inside page content open in a new tab, so the reader keeps their place.
// Links to another part of the same page (#anchor) stay in the same tab.
// Links to private Appia repositories get a "Members only" badge.
export default function MDXA(props) {
  const href = props.href || '';
  if (href.startsWith('#')) return <Link {...props} />;
  const link = <Link {...props} target="_blank" rel="noopener noreferrer" />;
  return isPrivate(href) ? <>{link}<MembersOnlyBadge /></> : link;
}
