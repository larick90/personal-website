import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import Work from './Work';

const meta = {
  component: Work,
  tags: ['ai-generated'],
} satisfies Meta<typeof Work>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Tender AI')).toBeVisible();
    await expect(canvas.getByText('KetoBalance')).toBeVisible();
  },
};
