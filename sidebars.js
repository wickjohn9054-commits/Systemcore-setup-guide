// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'index',
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/how-to-use',
        'getting-started/what-is-systemcore',
        'getting-started/background',
      ],
    },
    {
      type: 'category',
      label: 'Hardware',
      link: {type: 'doc', id: 'hardware/architecture'},
      items: [
        'hardware/architecture',
        'hardware/ports',
        'hardware/power',
        'hardware/can-bus',
        'hardware/smart-io-and-i2c',
        'hardware/indicators-and-peripherals',
        'hardware/specifications',
      ],
    },
    {
      type: 'category',
      label: 'roboRIO vs Systemcore',
      link: {type: 'doc', id: 'comparison/hardware'},
      items: [
        'comparison/hardware',
        'comparison/software',
        'comparison/wiring-differences',
        'comparison/removed-apis',
      ],
    },
    {
      type: 'category',
      label: 'Setup',
      link: {type: 'doc', id: 'setup/bill-of-materials'},
      items: [
        'setup/bill-of-materials',
        'setup/zero-to-motion',
        'setup/software',
        'setup/wiring',
        'setup/first-boot-and-imaging',
        'setup/connecting-and-networking',
      ],
    },
    {
      type: 'category',
      label: 'Programming',
      link: {type: 'doc', id: 'programming/execution-model'},
      items: [
        'programming/execution-model',
        'programming/robot-frameworks',
        'programming/opmodes',
        'programming/commands',
        'programming/telemetry-and-tools',
        'programming/migration',
      ],
    },
    {
      type: 'category',
      label: 'Kraken X60 Bench Test',
      link: {type: 'doc', id: 'kraken-test/index'},
      items: [
        'kraken-test/index',
        'kraken-test/safety-and-equipment',
        'kraken-test/wiring',
        'kraken-test/tuner-x',
        'kraken-test/robot-code',
        'kraken-test/results',
      ],
    },
    'onboarding',
    'troubleshooting',
    'faq',
    {
      type: 'category',
      label: 'Reference',
      items: [
        'reference/glossary',
        'reference/caveats',
        'reference/sources',
        'reference/video-library',
        'reference/wisconsin-preview',
        'reference/resources',
        'reference/systemcoretesting',
        'reference/image-credits',
      ],
    },
  ],
};

export default sidebars;
