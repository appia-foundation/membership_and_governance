import React from 'react';
import Admonition from '@theme/Admonition';
import Content from '@theme-original/DocItem/Content';

// Draft banner above every page. Remove it here, in one place, once the content is agreed.
export default function ContentWrapper(props) {
  return (
    <>
      <Admonition type="caution" title="Draft. Items marked TO CONFIRM are still being checked." />
      <Content {...props} />
    </>
  );
}
