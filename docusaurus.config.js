// @ts-check

const SITE = 'https://appiafoundation.org';
const JOIN = 'https://join.appiafoundation.org/';
const REPO = 'https://github.com/appia-foundation/membership_and_governance';
const LOGO_WHITE = 'img/Appia-logo_horizontal-white.svg';
const ICON_COLOUR = 'img/Appia-logo_icon-color.svg';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Appia: Governance and Membership',
  tagline: 'How Appia is governed, what members sign, and how to get started',
  favicon: ICON_COLOUR,

  // GitHub Pages: https://appia-foundation.github.io/membership_and_governance/
  url: 'https://appia-foundation.github.io',
  baseUrl: '/membership_and_governance/',
  organizationName: 'appia-foundation',
  projectName: 'membership_and_governance',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'throw'}},

  i18n: {defaultLocale: 'en', locales: ['en']},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          editUrl: `${REPO}/edit/main/`,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: [
            require.resolve('@fontsource/ibm-plex-sans/400.css'),
            require.resolve('@fontsource/ibm-plex-sans/500.css'),
            require.resolve('@fontsource/ibm-plex-sans/600.css'),
            require.resolve('@fontsource/ibm-plex-sans/700.css'),
            require.resolve('@fontsource/ibm-plex-mono/400.css'),
            './src/css/custom.css',
          ],
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Pages from the first version of this site keep working at their old addresses,
        // so links already sent in emails still land on the right page.
        redirects: [
          {from: '/docs/governance', to: '/docs/governance/overview'},
          {from: '/docs/what-you-agree-to', to: '/docs/membership-agreement'},
          {from: '/docs/how-joining-works', to: '/docs/onboarding/joining'},
          {from: '/docs/onboarding', to: '/docs/onboarding/after-joining'},
          {from: '/docs/membership-benefits', to: '/docs/onboarding/membership-levels'},
          {from: '/docs/faq', to: '/docs/reference/faq'},
        ],
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: ICON_COLOUR,
      colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
      docs: {sidebar: {hideable: true, autoCollapseCategories: true}},
      tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
      navbar: {
        logo: {alt: 'Appia Governance and Membership home', src: LOGO_WHITE},
        title: 'Governance and Membership',
        items: [
          {to: '/docs/discover/what-is-appia', label: 'About Appia', position: 'left', activeBaseRegex: '/docs/discover/'},
          {to: '/docs/onboarding/membership-levels', label: 'Before you join', position: 'left', activeBaseRegex: '/docs/(onboarding/membership-levels|membership-agreement/?$|membership-agreement/intellectual-property)'},
          {to: '/docs/onboarding/joining', label: 'Joining', position: 'left', activeBaseRegex: '/docs/(onboarding/joining|membership-agreement/(what-you-sign|membership-agreement-form|project-charter|working-group-charters|sponsorship-agreement|appendix-c))'},
          {to: '/docs/onboarding/after-joining', label: 'Onboarding', position: 'left', activeBaseRegex: '/docs/onboarding/(after-joining|technical-orientation)'},
          {to: '/docs/governance/overview', label: 'Governance', position: 'left', activeBaseRegex: '/docs/governance/'},
          {to: '/docs/reference/faq', label: 'FAQ', position: 'left'},
          {href: JOIN, label: 'Become a Member', position: 'right', className: 'navbar-cta'},
          {href: 'https://github.com/appia-foundation', position: 'right', className: 'header-github-link', 'aria-label': 'Appia on GitHub'},
        ],
      },
      footer: {
        style: 'dark',
        logo: {alt: 'Appia Foundation', src: LOGO_WHITE, href: SITE, width: 160},
        links: [
          {
            title: 'Governance',
            items: [
              {label: 'Governance overview', to: '/docs/governance/overview'},
              {label: 'Steering Committee', to: '/docs/governance/overview#steering-committee'},
              {label: 'Working Groups and task forces', to: '/docs/governance/working-groups'},
              {label: 'Decision making', to: '/docs/governance/decision-making'},
            ],
          },
          {
            title: 'Membership',
            items: [
              {label: 'What is Appia?', to: '/docs/discover/what-is-appia'},
              {label: 'Why join?', to: '/docs/discover/why-join'},
              {label: 'Levels and fees', to: '/docs/onboarding/membership-levels'},
              {label: 'The Membership Agreement', to: '/docs/membership-agreement'},
              {label: 'How joining and signing work', to: '/docs/onboarding/joining'},
              {label: 'Page-by-page walkthrough', to: '/docs/membership-agreement/what-you-sign'},
              {label: 'After you join', to: '/docs/onboarding/after-joining'},
              {label: 'FAQ', to: '/docs/reference/faq'},
            ],
          },
          {
            title: 'Appia',
            items: [
              {label: 'appiafoundation.org', href: SITE},
              {label: 'Governance and Process guidelines', href: 'https://appia-foundation.github.io/governance_and_process_guidelines/'},
              {label: 'GitHub', href: 'https://github.com/appia-foundation'},
              {label: 'LinkedIn', href: 'https://www.linkedin.com/company/appia-foundation/'},
              {label: 'JDF policies', href: 'https://jointdevelopment.org/policies/'},
            ],
          },
        ],
        copyright: `Joint Development Foundation Projects, LLC, APPIA Series. This guidance explains the Appia Membership Agreement Package; it is not legal advice and the executed agreement governs.`,
      },
      prism: {},
    }),
};

module.exports = config;
