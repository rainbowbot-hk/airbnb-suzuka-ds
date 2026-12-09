import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { StayCard } from "./StayCard";

const FIGMA_URL =
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=129-1355";

const SAMPLE_IMG =
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80";

const meta = {
  title: "Components/StayCard",
  component: StayCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 304 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    variant: "listing",
    title: "Suzuka Circuit View Hotel",
    subtitle: "12 min walk to Suzuka Circuit · Shiroko",
    dates: "Apr 2 – 6",
    price: "$380 night",
    rating: "4.96",
    imageSrc: SAMPLE_IMG,
    favorited: false,
    onToggleFavorite: fn(),
    onSelect: fn(),
  },
} satisfies Meta<typeof StayCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Listing: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-stay-card-heart"));
    await expect(args.onToggleFavorite).toHaveBeenCalledTimes(1);
    await expect(args.onSelect).not.toHaveBeenCalled();
  },
};

export const Favorited: Story = {
  args: { favorited: true },
};

export const SleepRoom: Story = {
  args: {
    variant: "sleep",
    title: "King Suite",
    subtitle: "1 king bed · Garden view",
  },
};
