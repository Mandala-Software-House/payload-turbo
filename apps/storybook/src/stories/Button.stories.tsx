import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "@repo/ui/components/button";

const meta = {
  title: "Button",
  component: Button,
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: "Click me",
    variant: "default",
    size: "default",
  },
};

export const Large: Story = {
  args: {
    children: "Click me",
    variant: "default",
    size: "lg",
  },
};

export const Small: Story = {
  args: {
    children: "Click me",
    variant: "default",
    size: "sm",
  },
};

export const Icon: Story = {
  args: {
    children: "⭐",
    variant: "default",
    size: "icon",
  },
};

export const Destructive: Story = {
  args: {
    children: "Click me",
    variant: "destructive",
    size: "default",
  },
};

export const Outline: Story = {
  args: {
    children: "Click me",
    variant: "outline",
    size: "default",
  },
};

export const Secondary: Story = {
  args: {
    children: "Click me",
    variant: "secondary",
    size: "default",
  },
};

export const Ghost: Story = {
  args: {
    children: "Click me",
    variant: "ghost",
    size: "default",
  },
};

export const Link: Story = {
  args: {
    children: "Click me",
    variant: "link",
    size: "default",
  },
};
