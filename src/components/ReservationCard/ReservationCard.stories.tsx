import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { ReservationCard } from "./ReservationCard";

const FIGMA_URL =
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=129-1355";

const SAMPLE_LINES = [
  { label: "$420 x 4 nights", amount: "$1,680" },
  { label: "Race weekend discount", amount: "-$260", isDiscount: true },
  { label: "Cleaning & service fee", amount: "$100" },
  { label: "City tax", amount: "$0" },
];

const meta = {
  title: "Components/ReservationCard",
  component: ReservationCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 396 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    mode: "booking",
    originalPrice: "$420",
    nightlyPrice: "$380",
    rating: "4.96",
    reviewCount: 318,
    checkIn: "4/2/2026",
    checkOut: "4/6/2026",
    guests: "2 guests",
    lineItems: SAMPLE_LINES,
    totalLabel: "Total before taxes",
    totalAmount: "$1,520",
    ctaLabel: "Reserve",
    onReserve: fn(),
  },
} satisfies Meta<typeof ReservationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BookingMode: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByTestId("ds-button");
    await expect(btn).toBeVisible();
    await userEvent.click(btn);
    await expect(args.onReserve).toHaveBeenCalledTimes(1);
  },
};

export const ConfirmationMode: Story = {
  args: {
    mode: "confirmation",
    hotelCategory: "Boutique hotel · Suzuka",
    hotelTitle: "Suzuka Circuit View Hotel",
    totalLabel: "Total (USD)",
    totalAmount: "$1,520",
  },
};
