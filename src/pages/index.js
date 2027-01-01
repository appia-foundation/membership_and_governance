import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import JoinLinks from '@site/src/components/JoinLinks';
import JoiningFlow from '@site/src/components/JoiningFlow';
import {LINKS} from '@site/src/components/JoiningFlow/steps';

import {progressHue} from '@site/src/components/Visual';
import styles from './index.module.css';

// "Why join?" in brief. The full page is docs/discover/why-join.md.
const WHY = [
  {icon: '✍️', title: 'Shape the specifications', text: 'Members write the specifications, in groups open to all of them.'},
  {icon: '👀', title: 'See the work as it happens', text: 'Working drafts, meetings and discussions, long before publication.'},
  {icon: '🤝', title: 'Work with peers', text: 'Providers, deployers, assessors and insurers across the AI value chain.'},
];

// The questions newcomers ask first. Answers are kept short; each links to the detail.
const TOP_FAQ = [
  {q: 'Who can join?', a: 'Organisations with a direct and material interest in the work. Membership covers your affiliates, and any number of your people can take part.', to: '/docs/reference/faq#about-appia'},
  {q: 'Do we need to build AI to join?', a: 'No. Appia is for the whole AI value chain: providers, integrators, component suppliers, deployers, assessment bodies and insurers.', to: '/docs/discover/what-is-appia#who-it-is-for'},
  {q: 'What does it cost?', a: 'US$50,000 a year for Steering, US$25,000 for General and US$1,000 for Contributor members.', to: '/docs/onboarding/membership-levels#which-level'},
  {q: 'Can our legal team change the agreement?', a: 'No. Every member signs the same agreement, as is. Questions are always welcome.', to: '/docs/membership-agreement#signed-as-is'},
  {q: 'How long does joining take?', a: 'It depends mostly on your own legal review and internal approval, so start that early.', to: '/docs/onboarding/joining#have-ready'},
];

// "Your journey to membership": what the organisation does at each stage, from first look to taking part.
const ORG_JOURNEY = [
  {
    stage: 'New to Appia', title: 'Discover Appia',
    text: 'Open specifications for showing AI conforms to international standards: what Appia delivers, who it is for and why organisations join.',
    primary: {label: 'What is Appia?', to: '/docs/discover/what-is-appia'},
    secondary: {label: 'Why join?', to: '/docs/discover/why-join'},
  },
  {
    stage: 'Before joining', title: 'Understand the agreement',
    text: 'Every member signs the same Appia Membership Agreement, as is. Share it with your legal and IP teams and choose your level.',
    primary: {label: 'What your organisation agrees to', to: '/docs/membership-agreement'},
    secondary: {label: 'Download the agreement (PDF)', to: LINKS.agreementPdf, file: true},
  },
  {
    stage: 'Ready to join', title: 'Start your journey',
    text: 'Apply online, naming your signatory, primary and billing contacts. Your signatory signs by Appia DocuSign; the Appia Chair countersigns.',
    primary: {label: 'Apply online', to: LINKS.startJourney, external: true},
    secondary: {label: 'How joining and signing work', to: '/docs/onboarding/joining'},
  },
  {
    stage: 'Once signed', title: 'Onboard your people',
    text: 'Each person registers with a work email on an approved member domain and gets access to GitHub, Google Drive, Slack and meetings.',
    primary: {label: 'Onboarding', to: '/docs/onboarding/after-joining'},
    secondary: {label: 'Registration form', to: LINKS.register, external: true},
  },
  {
    stage: 'Taking part', title: 'Contribute to Appia',
    text: 'Find your task force, the repositories and the project board, and make your first contribution to a Core Specification.',
    primary: {label: 'Technical orientation', to: '/docs/onboarding/technical-orientation'},
    secondary: {label: 'Working Groups and task forces', to: '/docs/governance/working-groups'},
  },
];

function JourneyLink({item, className}) {
  const props = item.external ? {target: '_blank', rel: 'noopener noreferrer'} : item.file ? {target: '_blank', rel: 'noopener noreferrer'} : {};
  return <Link className={className} to={item.to} {...props}>{item.label} →</Link>;
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className="container">
        <p className={styles.eyebrow}>Appia Foundation</p>
        <Heading as="h1" className={styles.title}>
          Governance and Membership
        </Heading>
        <p className={styles.subtitle}>
          Appia writes open specifications that let organisations show their AI conforms to
          international standards. This guide takes your organisation from first look to active member.
        </p>
        <h2 className={styles.heroJourneyTitle}>Your journey to membership</h2>
        <div className={styles.ojGrid}>
          {ORG_JOURNEY.map((j, i) => (
            <div key={j.title} className={styles.ojCard} style={{'--h': progressHue(i, ORG_JOURNEY.length)}}>
              <p className={styles.ojStage}><span className={styles.ojNum}>{i + 1}</span>{j.stage}</p>
              <Heading as="h3" className={styles.ojTitle}>{j.title}</Heading>
              <p className={styles.ojText}>{j.text}</p>
              <div className={styles.ojActions}>
                <JourneyLink item={j.primary} className={styles.ojButton} />
                <JourneyLink item={j.secondary} className={styles.ojLink} />
              </div>
            </div>
          ))}
        </div>
        <a className={styles.textButton} href="#how-joining-works">
          How joining works ↓
        </a>
      </div>
    </header>
  );
}

function Intro() {
  return (
    <section id="about" className={styles.intro}>
      <div className="container">
        <div className={styles.introGrid}>
          <div className={styles.introText}>
            <Heading as="h2">What is Appia?</Heading>
            <p>
              International standards and laws say what trustworthy AI should look like, but not how to show that a
              particular system meets them. Appia is the <strong>connecting layer</strong>: open, modular specifications
              that turn those standards into criteria an organisation can be assessed against.
            </p>
            <p>
              Each organisation applies only the modules that fit its role, and evidence of conformity passes down the
              supply chain, so the same thing is not assessed twice.
            </p>
            <Link to="/docs/discover/what-is-appia">More about Appia →</Link>{' '}·{' '}
            <a href="https://appiafoundation.org/" target="_blank" rel="noopener noreferrer">appiafoundation.org</a>
          </div>
          <div className={styles.why}>
            <p className={styles.whyLabel}>Why join?</p>
            {WHY.map((w) => (
              <div key={w.title} className={styles.whyItem}>
                <span className={styles.whyIcon} aria-hidden="true">{w.icon}</span>
                <span><strong>{w.title}</strong><br />{w.text}</span>
              </div>
            ))}
            <Link to="/docs/discover/why-join">What membership gives you →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function KeyPoints() {
  return (
    <section id="key-points" className={styles.keyPoints}>
      <div className="container">
        <div className={styles.ojNotes}>
          <p className={styles.ojNote}>
            <strong>The agreement is non-negotiable.</strong> Every member signs the same documents, as is, so
            redlines are not accepted. Your legal team can review it in full before you apply, and questions are always
            welcome: contact the <a href="https://appiafoundation.org/" target="_blank" rel="noopener noreferrer">Appia team</a>.{' '}
            <Link to="/docs/membership-agreement#signed-as-is">Why →</Link>
          </p>
          <p className={styles.ojNote}>
            <strong>Taking part binds your organisation.</strong> When your people join the Working Group or contribute,
            its copyright and patent terms apply to your organisation. Register with your work email on your
            organisation's approved domain.{' '}
            <Link to="/docs/membership-agreement/intellectual-property">IP terms →</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

function Ready() {
  return (
    <section id="ready" className={styles.situations}>
      <div className="container">
        <Heading as="h2">Ready to join?</Heading>
        <p className={styles.lede}>Review the agreement with your legal team, compare the levels, then apply online.</p>
        <JoinLinks />
      </div>
    </section>
  );
}

function TopQuestions() {
  return (
    <section id="questions" className={styles.sections}>
      <div className="container">
        <Heading as="h2">Common questions</Heading>
        <div className={styles.faq}>
          {TOP_FAQ.map((f) => (
            <details key={f.q} className={styles.faqItem}>
              <summary>{f.q}</summary>
              <p>{f.a} <Link to={f.to}>More →</Link></p>
            </details>
          ))}
        </div>
        <p className={styles.faqMore}><Link to="/docs/reference/faq">All questions →</Link></p>
      </div>
    </section>
  );
}

const PAGE_NAV = [
  {id: 'about', label: 'What is Appia?'},
  {id: 'key-points', label: 'Key points'},
  {id: 'how-joining-works', label: 'How joining works'},
  {id: 'questions', label: 'Common questions'},
  {id: 'ready', label: 'Ready to join?'},
]

function PageNav() {
  const [active, setActive] = useState(PAGE_NAV[0].id);
  useEffect(() => {
    const els = PAGE_NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen.length) setActive(seen[0].target.id);
      },
      {rootMargin: '-90px 0px -55% 0px', threshold: 0},
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  // On small screens the menu is a horizontal chip bar: keep the active chip visible.
  useEffect(() => {
    if (window.innerWidth > 996) return;
    const el = document.querySelector(`nav[aria-label="On this page"] a[href="#${active}"]`);
    const bar = el && el.closest('ol');
    if (bar) bar.scrollTo({left: el.offsetLeft - 16, behavior: 'smooth'});
  }, [active]);
  return (
    <nav className={styles.pageNav} aria-label="On this page">
      <span className={styles.pageNavTitle}>On this page</span>
      <ol>
        {PAGE_NAV.map((n, i) => (
          <li key={n.id}>
            <a href={`#${n.id}`} className={clsx(active === n.id && styles.navActive)} style={{'--h': progressHue(i, PAGE_NAV.length)}}>
              <span className={styles.navNum}>{i + 1}</span>
              {n.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function Home() {
  return (
    <Layout
      title="Governance and Membership"
      description="What the Appia Foundation is, why organisations join, and how to join and get started: membership, the agreement, onboarding and governance.">
      <Hero />
      <main>
        <div className={clsx('container', styles.withNav)}>
          <div className={styles.navCol}>
            <PageNav />
          </div>
          <div className={styles.mainCol}>
            <Intro />
            <KeyPoints />
            <JoiningFlow />
            <TopQuestions />
            <Ready />
          </div>
        </div>
      </main>
    </Layout>
  );
}
