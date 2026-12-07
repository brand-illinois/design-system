import type { StorybookConfig } from '@storybook/web-components-vite';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
      ],
  "framework": "@storybook/web-components-vite",

    async viteFinal(config) {
    config.base = '/design-system/';
    return config;
  },

  storySorts: [{ order: ["How-to-use-this-Guide", "Changelog", "Required Elements", ["Header"], ["Footer"], "Components", ["Header Menu"], ["Button"]] }]
};
export default config;