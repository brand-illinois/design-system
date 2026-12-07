import type { Meta, StoryObj } from '@storybook/web-components';
import { Footer } from './footer';
import type { FooterProps } from './footer';



const meta = {
  title: 'Required Elements/Footer',
  render: Footer,
  args: {
    primaryUnit: 'Sample Parent Unit',
    primaryUnitLink: 'https://stratcom.illinois.edu/',
    siteName: 'Sample Site Name',
    siteNameLink: 'https://brand.illinois.edu/',
    cta1: true,
    cta2: true,
    cta3: true,
    ctaSlotName1: 'Apply',
    ctaSlotLink1: '/apply',
    ctaSlotName2: 'Visit',
    ctaSlotLink2: '/visit',
    ctaSlotName3: 'Give',
    ctaSlotLink3: '/give',
    column1: true,
    column2: true,
    column3: true,
    column4: true
  },
} satisfies Meta<FooterProps>;

export default meta;

type Story = StoryObj<FooterProps>;

export const Default: Story = {};



