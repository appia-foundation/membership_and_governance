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

const JOURNEY = [
  {n: 1, hue: 32, stage: 'Before you join', title: 'Explore Appia and the agreement', text: 'What Appia is, why join, levels and the agreement', to: '/docs/discover/what-is-appia'},
  {n: 2, hue: 172, stage: 'Joining', title: 'Start your journey: apply and sign', text: 'Apply online, then DocuSign', to: LINKS.startJourney},
  {n: 3, hue: 214, stage: 'Onboarding', title: 'Onboard into Appia', text: 'Registration on an approved member domain', to: '/docs/onboarding/after-joining'},
];

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className="container">
        <p className={styles.eyebrow}>Appia Foundation · hosted by the Linux Foundation</p>
        <Heading as="h1" className={styles.title}>
          Governance and Membership
        </Heading>
        <p className={styles.subtitle}>
          Appia writes open specifications that let organisations show their AI conforms to
          international standards. This guide takes your organisation from first look to active member.
        </p>
        <div className={styles.journey}>
          {JOURNEY.map((j) => (
            <Link key={j.n} to={j.to} className={styles.journeyCard} style={{'--h': j.hue}}>
              <span className={styles.journeyNum}>{j.n}</span>
              <span className={styles.journeyStage}>{j.stage}</span>
              <span className={styles.journeyTitle}>{j.title} →</span>
              <span className={styles.journeyText}>{j.text}</span>
            </Link>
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
            <Link to="/docs/discover/what-is-appia">More about Appia →</Link>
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

function SignedAsIs() {
  return (
    <section className={styles.ruleWrap}>
      <div className="container">
        <div className={styles.rule}>
          <div className={styles.ruleIcon} aria-hidden="true">§</div>
          <div>
            <p className={styles.ruleTitle}>One agreement, signed as is, by every member</p>
            <p className={styles.ruleText}>
              The Appia Membership Agreement Package is the same for every organisation. It is executed
              without amendment: redlines are not accepted. Questions are always welcome.
            </p>
          </div>
          <Link className={styles.ruleLink} to="/docs/membership-agreement#signed-as-is">
            Why →
          </Link>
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
            <JoiningFlow />
            <SignedAsIs />
            <TopQuestions />
            <Ready />
          </div>
        </div>
      </main>
    </Layout>
  );
}
