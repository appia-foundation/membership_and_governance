import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './index.module.css';

const JOIN = 'https://join.appiafoundation.org/';
const REGISTER = 'https://docs.google.com/forms/d/1C72_DKitZ-p126ewgB1XqeCu57ugvtNI_76dhxYiPwM/viewform';
const PDF = '/files/Appia-Membership-Agreement-Package-JDF-v6.0-2026-04-02.pdf';

const JOURNEY = [
  {
    step: '1',
    when: 'Before joining',
    title: 'Understand the agreement',
    accent: 'amber',
    text: 'Every member signs the same Membership Agreement Package. Share it with your legal team and choose your membership level. The agreement is non-negotiable: redlines are not accepted.',
    primary: { label: 'What your organisation agrees to', to: '/docs/what-you-agree-to' },
    secondary: { label: 'Download the package (PDF)', file: PDF },
  },
  {
    step: '2',
    when: 'Ready to join',
    title: 'Start your journey',
    accent: 'teal',
    text: 'Submit your intent to join through the online application. Your authorised signatory then receives the agreement by DocuSign, and the Appia Chair countersigns.',
    primary: { label: 'Apply online', href: JOIN },
    secondary: { label: 'How joining works', to: '/docs/how-joining-works' },
  },
  {
    step: '3',
    when: 'Once the agreement is signed',
    title: 'Onboard your people',
    accent: 'navy',
    text: 'Each person registers to get access to the private GitHub repositories, Google Drive, Slack, meeting series and mailing lists. Register with your work email on an approved member domain.',
    primary: { label: 'Onboarding', to: '/docs/onboarding' },
    secondary: { label: 'Registration form', href: REGISTER },
  },
];

const SECTIONS = [
  { title: 'How Appia is governed', description: 'The Steering Committee, membership levels, Working Groups and the IP framework.', to: '/docs/governance' },
  { title: 'What your organisation agrees to', description: 'The package in plain English, for legal teams and signatories.', to: '/docs/what-you-agree-to' },
  { title: 'How joining works', description: 'From application to countersignature, and who does what.', to: '/docs/how-joining-works' },
  { title: 'Onboarding', description: 'Registering your people, approved domains and choosing your groups.', to: '/docs/onboarding' },
  { title: 'Membership benefits', description: 'What each membership level gives you, and the fees.', to: '/docs/membership-benefits' },
  { title: 'FAQ', description: 'Short answers to the questions organisations ask most.', to: '/docs/faq' },
];

function ActionLink({item, className}) {
  const fileUrl = useBaseUrl(item.file || '/');
  if (item.file) {
    return <a className={className} href={fileUrl} target="_blank" rel="noopener noreferrer">{item.label} →</a>;
  }
  return item.href ? (
    <a className={className} href={item.href} target="_blank" rel="noopener noreferrer">{item.label} →</a>
  ) : (
    <Link className={className} to={item.to}>{item.label} →</Link>
  );
}

function Hero() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <p className={styles.eyebrow}>Appia Foundation</p>
        <Heading as="h1" className="hero__title">Governance and Membership</Heading>
        <p className="hero__subtitle">
          Everything your organisation needs to join Appia, in three steps: understand the agreement,
          apply, then onboard your people.
        </p>
      </div>
    </header>
  );
}

function Journey() {
  return (
    <section className={styles.journey}>
      <div className="container">
        <Heading as="h2">Your journey to membership</Heading>
        <div className={styles.journeyGrid}>
          {JOURNEY.map((s) => (
            <div key={s.step} className={clsx(styles.stepCard, styles[s.accent])}>
              <div className={styles.stepHead}>
                <span className={styles.stepNum}>{s.step}</span>
                <span className={styles.when}>{s.when}</span>
              </div>
              <Heading as="h3">{s.title}</Heading>
              <p>{s.text}</p>
              <div className={styles.actions}>
                <ActionLink item={s.primary} className={clsx('button button--primary', styles.primaryBtn)} />
                <ActionLink item={s.secondary} className={styles.secondaryLink} />
              </div>
            </div>
          ))}
        </div>
        <div className={styles.notices}>
          <div className={styles.notice}>
            <strong>The agreement is non-negotiable.</strong> Every member signs the same documents, so
            redlines are not accepted. Your legal team can review it in full before you apply.
          </div>
          <div className={styles.notice}>
            <strong>Use an approved member domain.</strong> Access is limited to people at member
            organisations. Register with an email address on your organisation's approved domain, or the
            request cannot be approved.
          </div>
        </div>
      </div>
    </section>
  );
}

function Sections() {
  return (
    <section className={styles.sections}>
      <div className="container">
        <Heading as="h2">Read more</Heading>
        <div className={styles.sectionGrid}>
          {SECTIONS.map((item) => (
            <Link key={item.to} className={styles.sectionCard} to={item.to}>
              <Heading as="h3">{item.title}</Heading>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Governance and Membership"
      description="How the Appia Foundation is governed, what your organisation agrees to, and how to join and onboard.">
      <Hero />
      <main>
        <Journey />
        <Sections />
      </main>
    </Layout>
  );
}
