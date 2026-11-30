import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Ticker from './Ticker';

const meta = {
  component: Ticker,
  tags: ['ai-generated'],
} satisfies Meta<typeof Ticker>;

export default meta;
type Story = StoryObj<typeof meta>;

// Static marquee of client logos — no interactive behavior to assert beyond mounting.
export const Default: Story = {};
