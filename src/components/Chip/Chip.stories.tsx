import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chip } from "./Chip";

const FIGMA_URL =
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=169-1479";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Selectable filter and amenity pill chip matching the Airbnb UI Kit Chips component set.",
      },
    },
  },
  args: { selected: false, disabled: false, children: "Near Suzuka Circuit", onClick: fn() },
  argTypes: {
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await userEvent.click(chip);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Selected: Story = {
  args: { selected: true, children: "All Stays" },
};

export const Disabled: Story = {
  args: { disabled: true, children: "Sold Out", onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const FilterBar: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Chip {...args} selected>All Stays</Chip>
      <Chip {...args}>Near Suzuka Circuit</Chip>
      <Chip {...args}>Near Station</Chip>
      <Chip {...args}>Onsen &amp; Spa</Chip>
      <Chip {...args}>Race Weekend</Chip>
    </div>
  ),
};
