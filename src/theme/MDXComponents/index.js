import MDXComponents from '@theme-original/MDXComponents';
import {Flow, Facts, Cards, Pricing, Decision, Summary, SignAreas} from '@site/src/components/Visual';
import JoinLinks from '@site/src/components/JoinLinks';
import A from '@site/src/components/MDXA';
import PageMap from '@site/src/components/PageMap';
import {PageStep, StepRow, ActionBar} from '@site/src/components/PageStep';
import {MembersOnlyNote, MembersOnlyBadge} from '@site/src/components/MembersOnly';
import StepCards, {StepCard} from '@site/src/components/StepCards';

// Make the visual components available on every page without imports.
export default {...MDXComponents, a: A, Flow, Facts, Cards, Pricing, Decision, Summary, JoinLinks, PageMap, SignAreas, PageStep, StepRow, ActionBar, MembersOnlyNote, MembersOnlyBadge, StepCards, StepCard};
