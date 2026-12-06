// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const REPO = 'https://github.com/wickjohn9054-commits/Systemcore-setup-guide';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Systemcore Setup Guide',
  tagline: 'Set up, wire, image and program the FRC 2027 Systemcore controller',
  favicon: 'img/favicon.svg',

  url: 'https://wickjohn9054-commits.github.io',
  baseUrl: '/Systemcore-setup-guide/',
  organizationName: 'wickjohn9054-commits',
  projectName: 'Systemcore-setup-guide',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    mermaid: true,
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },
  themes: ['@docusaurus/theme-mermaid'],

  i18n: {defaultLocale: 'en', locales: ['en']},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: `${REPO}/edit/main/`,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      docs: {sidebar: {hideable: true, autoCollapseCategories: false}},
      announcementBar: {
        id: 'alpha-status',
        content:
          'Systemcore hardware and WPILib 2027 are in <b>alpha</b>. Anything marked <i>(verify)</i> must be checked against final documentation.',
        isCloseable: true,
      },
      navbar: {
        title: 'Systemcore Setup Guide',
        logo: {alt: 'Systemcore', src: 'img/favicon.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'},
          {to: '/setup/first-boot-and-imaging', label: 'Imaging', position: 'left'},
          {to: '/programming/migration', label: 'Migration', position: 'left'},
          {to: '/reference/video-library', label: 'Videos', position: 'left'},
          {href: REPO, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Guide',
            items: [
              {label: 'Introduction', to: '/'},
              {label: 'Setup', to: '/setup/bill-of-materials'},
              {label: 'Programming', to: '/programming/execution-model'},
              {label: 'Kraken X60 bench test', to: '/kraken-test/'},
            ],
          },
          {
            title: 'Official docs',
            items: [
              {label: 'WPILib (2027)', href: 'https://docs.wpilib.org/en/latest/'},
              {label: 'CTRE Phoenix 6', href: 'https://v6.docs.ctr-electronics.com/'},
              {label: 'REV Robotics', href: 'https://docs.revrobotics.com/'},
              {label: 'SystemcoreTesting', href: 'https://github.com/wpilibsuite/SystemcoreTesting'},
            ],
          },
          {
            title: 'More',
            items: [
              {label: 'GitHub', href: REPO},
              {label: 'Original guide (.docx)', href: `${REPO}/raw/main/Systemcore_Guide.docx`},
              {label: 'Unofficial FRC Discord', href: 'http://discord.gg/frc'},
            ],
          },
        ],
        copyright:
          'Community guide for FRC teams. Not affiliated with FIRST, WPILib, Limelight or CTR Electronics.',
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['java', 'bash'],
      },
      tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
    }),
};

export default config;
