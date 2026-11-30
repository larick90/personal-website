import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import About from './About';

const meta = {
  component: About,
  tags: ['ai-generated'],
} satisfies Meta<typeof About>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('ABOUT')).toBeVisible();
    await expect(canvas.getByText('Figma')).toBeVisible();
  },
};

// Skill pills use bg-[#e8eaf0] — fails if globals.css (Tailwind) didn't load.
export const CssCheck: Story = {
  play: async ({ canvas }) => {
    const pill = canvas.getByText('Figma');
    await expect(getComputedStyle(pill).backgroundColor).toBe('rgb(232, 234, 240)');
  },
};
