import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import CTA from './CTA';

const meta = {
  component: CTA,
  tags: ['ai-generated'],
} satisfies Meta<typeof CTA>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /send message/i })).toBeVisible();
    await expect(canvas.getByRole('link', { name: /download\s*resume/i })).toHaveAttribute('href', expect.stringContaining('drive.google.com'));
  },
};
