import type { Meta, StoryObj } from '@storybook/web-components';
import { HeaderMenu } from './headermenu';
import type {HeaderMenuProps } from './headermenu';


const meta = {
  title: 'Required Elements/Header Menu',
  render: HeaderMenu,
  args: {
    section1label: 'Sample Section 1',
    section1Link: 'https://stratcom.illinois.edu/',
    children1label: 'Sample Child 1',
    children1Link: 'https://stratcom.illinois.edu/',
    section2label: 'Sample Section 2',
    section2Link: 'https://stratcom.illinois.edu/',
    children2label: 'Sample Child 2',
    children2Link: 'https://stratcom.illinois.edu/',
    section3label: 'Sample Section 3',
    section3Link: 'https://stratcom.illinois.edu/',
    children3label: 'Sample Child 3',
    children3Link: 'https://stratcom.illinois.edu/',
    section4label: 'Sample Section 4',
    section4Link: 'https://stratcom.illinois.edu/',
    children4label: 'Sample Child 4',
    children4Link: 'https://stratcom.illinois.edu/',
    LandingPages: true,
    MegaMenu: false,
  },
} satisfies Meta<HeaderMenuProps>;

export default meta;

type Story = StoryObj<HeaderMenuProps>;

export const Default: Story = {};

export const MegaMenu: Story = {
  args: {
    MegaMenu: true,
  },
};
