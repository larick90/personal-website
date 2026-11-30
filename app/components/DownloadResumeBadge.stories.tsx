import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import DownloadResumeBadge from './DownloadResumeBadge';

const meta = {
  component: DownloadResumeBadge,
  tags: ['ai-generated'],
} satisfies Meta<typeof DownloadResumeBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    // MetalFx is loaded via `next/dynamic({ ssr: false })`, so the link mounts
    // asynchronously — `findByRole` waits for it instead of failing immediately.
    const link = await canvas.findByRole('link', { name: /download resume/i });
    await expect(link).toHaveAttribute('target', '_blank');
  },
};
