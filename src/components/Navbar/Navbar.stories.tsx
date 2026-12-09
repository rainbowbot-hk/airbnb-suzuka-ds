import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navbar } from "./Navbar";

const FIGMA_URL =
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=150-2325";

const meta = {
  title: "Components/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: {
    mode: "header",
    showMiniSearch: true,
    location: "Suzuka",
    dates: "Apr 2 – 6",
    checkIn: "Apr 2",
    checkOut: "Apr 6",
    guests: "2 guests",
    onLogoClick: fn(),
    onSearchClick: fn(),
    onSearch: fn(),
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithMiniSearch: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-navbar-search"));
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
  },
};

export const CleanHomeHeader: Story = {
  args: { mode: "header", showMiniSearch: false },
};

export const ExpandedHeroSearch: Story = {
  args: {
    mode: "hero-search",
    location: "Suzuka, Mie, Japan",
    checkIn: "Apr 2",
    checkOut: "Apr 6",
    guests: "2 guests",
  },
};
