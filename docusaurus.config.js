// @ts-check

const SITE = 'https://appiafoundation.org';
const JOIN = 'https://join.appiafoundation.org/';
const REPO = 'https://github.com/appia-foundation/membership_and_governance';
const LOGO_WHITE = 'img/Appia-logo_horizontal-white.svg';
const ICON_COLOUR = 'img/Appia-logo_icon-color.svg';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Appia Foundation: Governance and Membership',
  tagline: 'How Appia is governed, what your organisation agrees to, and how to join',
  favicon: ICON_COLOUR,

  // GitHub Pages: https://appia-foundation.github.io/membership_and_governance/
  url: 'https://appia-foundation.github.io',
  baseUrl: '/membership_and_governance/',
  organizationName: 'appia-foundation',
  projectName: 'membership_and_governance',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          editUrl: `${REPO}/edit/main/`,
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        indexBlog: false,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: ICON_COLOUR,
      colorMode: { defaultMode: 'dark', respectPrefersColorScheme: true },
      navbar: {
        title: 'Governance and Membership',
        logo: { alt: 'Governance and Membership home', src: LOGO_WHITE, href: '/' },
        items: [
          { type: 'docSidebar', sidebarId: 'guide', position: 'left', label: 'Guide' },
          { to: '/docs/faq', label: 'FAQ', position: 'left' },
          { type: 'search', position: 'right' },
          { href: SITE, label: 'Appia Foundation', position: 'right', target: '_blank', rel: 'noopener noreferrer' },
          { href: REPO, position: 'right', className: 'header-github-link', 'aria-label': 'GitHub repository' },
          { href: JOIN, label: 'Become a Member', position: 'right', className: 'navbar-cta', target: '_blank', rel: 'noopener noreferrer' },
        ],
      },
      footer: {
        style: 'dark',
        logo: { alt: 'Appia Foundation', src: LOGO_WHITE, href: SITE, width: 180, target: '_blank' },
        links: [
          {
            title: 'Joining',
            items: [
              { label: 'How joining works', to: '/docs/how-joining-works' },
              { label: 'Onboarding', to: '/docs/onboarding' },
              { label: 'Membership benefits', to: '/docs/membership-benefits' },
              { label: 'Apply online', href: JOIN },
            ],
          },
          {
            title: 'Governance',
            items: [
              { label: 'How Appia is governed', to: '/docs/governance' },
              { label: 'What your organisation agrees to', to: '/docs/what-you-agree-to' },
              { label: 'FAQ', to: '/docs/faq' },
            ],
          },
          {
            title: 'Community',
            items: [
              { label: 'appiafoundation.org', href: SITE },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/company/appia-foundation/' },
              { label: 'X', href: 'https://x.com/appiafoundation' },
              { label: 'GitHub', href: 'https://github.com/appia-foundation' },
            ],
          },
        ],
        copyright: `Joint Development Foundation Projects, LLC, APPIA Series. This page summarises the Appia Membership Agreement Package for ease of reading. It is not legal advice. The Membership Agreement Package and any executed agreement take precedence.`,
      },
      prism: {},
    }),
};

module.exports = config;
