import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import Review from './Review';

const meta = {
  component: Review,
  tags: ['ai-generated'],
} satisfies Meta<typeof Review>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('WHAT PEOPLE SAY')).toBeVisible();
    await expect(canvas.getByText('Mathias Kutt')).toBeVisible();
  },
};
