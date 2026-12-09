import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callout } from "./Callout";

const FIGMA_URL =
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=144-1886";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: {
    variant: "highlight",
    title: "Rare find for F1 Weekend.",
    description: "Only 2 suites left for Apr 2 – 6.",
    showDiamond: true,
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PropertyHighlight: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeVisible();
  },
};

export const SubtleTransitInfo: Story = {
  args: {
    variant: "subtle",
    title: "Direct Suzuka Circuit Access",
    description:
      "12 min walk to Main Gate · 5 min to Kintetsu Shiroko Station · Free race-day shuttle every 10 min.",
    showDiamond: false,
  },
};
