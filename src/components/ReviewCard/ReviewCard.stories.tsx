import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ReviewCard } from "./ReviewCard";

const FIGMA_URL =
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=174-1464";

const meta = {
  title: "Components/ReviewCard",
  component: ReviewCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: {
    mode: "comment",
    author: "Kenji T.",
    date: "April 2025 · Attended Japanese GP",
    comment:
      "Unbeatable location for Suzuka race weekend. Walking past cherry blossoms to Main Gate in 12 minutes and relaxing in the hinoki onsen afterward made the trip unforgettable.",
  },
} satisfies Meta<typeof ReviewCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GuestComment: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-review-card")).toBeVisible();
  },
};

export const RatingScale: Story = {
  args: {
    mode: "scale",
    metrics: [
      { label: "Cleanliness", score: 4.9 },
      { label: "Accuracy", score: 5.0 },
      { label: "Communication", score: 4.9 },
      { label: "Location", score: 5.0 },
      { label: "Check-in", score: 4.9 },
      { label: "Value", score: 4.8 },
    ],
  },
};
