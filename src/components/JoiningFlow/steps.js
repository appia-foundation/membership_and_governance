// The nine steps of joining Appia, in three stages. Edit the text here; the home page and the
// joining page pick it up. "actor" must be one of the keys in ACTORS.
// Roles are used rather than names so the page stays correct when people change.

export const ACTORS = {
  org: {label: 'Joining organisation'},
  pm: {label: 'Appia PM (Linux Foundation)'},
  mo: {label: 'Linux Foundation (DocuSign)'},
  chair: {label: 'Appia Chair'},
};

export const LINKS = {
  agreementPdf: 'pathname:///files/Appia-Membership-Agreement-Package-JDF-v6.0-2026-04-02.pdf',
  benefits: 'https://appiafoundation.org/join/',
  startJourney: 'https://join.appiafoundation.org/',
  register: 'https://docs.google.com/forms/d/1C72_DKitZ-p126ewgB1XqeCu57ugvtNI_76dhxYiPwM/viewform',
  contact: 'https://appiafoundation.org/',
};

const MA = '/docs/membership-agreement';

export const STAGES = {
  1: 'Before you join',
  2: 'Joining',
  3: 'Onboarding',
};

export const STEPS = [
  {
    stage: 1,
    title: 'Review the agreement and levels',
    actor: 'org',
    summary: 'Share the Membership Agreement Package with your legal team and choose a level.',
    todo: [
      'Download the non-executable Membership Agreement Package and share it, with this guide, with your legal and IP teams.',
      'Compare the membership levels and fees.',
      'Identify the authorised signatory who will sign for your organisation.',
    ],
    links: [
      {label: 'Download the package (PDF)', to: LINKS.agreementPdf},
      {label: 'Levels and fees', to: '/docs/onboarding/membership-levels'},
      {label: 'Understanding the agreement', to: MA},
    ],
  },
  {
    stage: 2,
    title: 'Apply online',
    actor: 'org',
    summary: 'Submit your intent to join at join.appiafoundation.org.',
    todo: [
      'Open "Start your journey" and complete the Appia application (LFX Member Enrollment).',
      'Confirm your organisation\'s legal details and choose Steering, General or Contributor.',
      'Name three contacts: the Authorised Signatory, the Primary Contact and the Billing Contact. One person can hold several roles; each needs a corporate email address.',
      'Steering and General: a Linux Foundation membership is required. It can be added in the same application if you do not already hold one.',
    ],
    links: [
      {label: 'Start your journey', to: LINKS.startJourney},
      {label: 'What to have ready', to: '/docs/onboarding/joining#have-ready'},
    ],
  },
  {
    stage: 2,
    title: 'Application reviewed',
    actor: 'pm',
    summary: 'The Appia PM validates the application.',
    todo: [
      'The application is checked: legal entity, level, authorised signatory, contacts and, where needed, Linux Foundation membership.',
      'Once validated, the agreement is issued for signature.',
    ],
    links: [],
  },
  {
    stage: 2,
    title: 'Agreement sent by DocuSign',
    actor: 'mo',
    summary: 'The envelope goes to your Authorised Signatory.',
    todo: [
      'The Membership Agreement is sent by DocuSign to the Authorised Signatory named in the application. Look out for it, including in spam.',
      'The Project Sponsorship Agreement (and Linux Foundation membership, if needed) is included.',
      'Need a different signatory? Ask before the agreement is countersigned.',
    ],
    links: [{label: 'Page-by-page walkthrough', to: `${MA}/what-you-sign`}],
  },
  {
    stage: 2,
    title: 'Signatory signs',
    actor: 'org',
    summary: 'The three areas, signed as is.',
    todo: [
      'Three areas: ① membership level and ② Member signature block (Membership Agreement, PDF p. 2); ③ Sponsorship Agreement signature (PDF p. 27).',
      'Enter the full postal address, not just a region or country.',
      'The agreement is signed as is: redlines are not accepted.',
    ],
    links: [
      {label: 'The three areas to sign', to: `${MA}/what-you-sign#three-areas`},
      {label: 'Final checklist', to: `${MA}/what-you-sign#signature-checklist`},
    ],
  },
  {
    stage: 2,
    title: 'Countersigned',
    actor: 'chair',
    summary: 'The Appia Chair signs for the Project.',
    todo: [
      'DocuSign routes the Membership Agreement to the Appia Chair (the Vice Chair during the Chair\'s absence), who countersigns for Joint Development Foundation Projects, LLC, APPIA Series.',
      'The Linux Foundation countersigns the Sponsorship Agreement.',
      'Your membership takes effect on countersignature.',
    ],
    links: [{label: 'Term and withdrawal', to: `${MA}/membership-agreement-form#ma-2`}],
  },
  {
    stage: 2,
    title: 'Fully executed',
    actor: 'mo',
    summary: 'Your membership record is created and your Billing Contact is invoiced.',
    todo: [
      'A notification goes to the Linux Foundation and the Appia PM.',
      'The Billing Contact receives the invoice; the fee is due within 30 days. If you need a purchase order, the Linux Foundation coordinates it before invoicing.',
    ],
    links: [{label: 'Fees and invoicing', to: `${MA}/sponsorship-agreement#sa-2`}],
  },
  {
    stage: 3,
    title: 'Welcome and onboarding',
    actor: 'pm',
    summary: 'The Appia PM welcomes your organisation.',
    todo: [
      'Welcome email to your contacts with the onboarding steps for your people.',
      'Steering Members designate their Steering Committee participant.',
      'Your organisation\'s email domain is added to the approved member domains (TO CONFIRM who does this).',
    ],
    links: [{label: 'After you join', to: '/docs/onboarding/after-joining'}],
  },
  {
    stage: 3,
    title: 'Participants get access',
    actor: 'org',
    summary: 'Each person registers with a work email on an approved member domain.',
    todo: [
      'Each participant completes the registration form and chooses the groups to join.',
      'They are added to the private GitHub repositories, Google Drive, Slack, meeting series and distribution lists.',
      'Joining a Working Group binds your organisation to its Working Group Charter.',
    ],
    links: [
      {label: 'After you join', to: '/docs/onboarding/after-joining'},
      {label: 'Technical orientation', to: '/docs/onboarding/technical-orientation'},
    ],
  },
];
