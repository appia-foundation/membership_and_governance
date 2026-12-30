import React from 'react';
import Content from '@theme-original/DocItem/Content';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import StageBar, {PAGE_STAGE} from '@site/src/components/StageBar';

// Pages on the member journey show which stage they belong to.
export default function ContentWrapper(props) {
  const {metadata} = useDoc();
  const stage = PAGE_STAGE[metadata.id];
  return (
    <>
      {stage && <StageBar current={stage} />}
      <Content {...props} />
    </>
  );
}
