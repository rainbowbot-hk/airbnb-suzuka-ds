import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=67-1332";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Airbnb action button. Use Primary once per screen for the main CTA (Reserve, Back to Home), Secondary for supporting dark actions, and Tertiary for outlined actions (Share, Save).",
      },
    },
  },
  args: {
    variant: "primary",
    size: "m",
    fullWidth: false,
    disabled: false,
    children: "Reserve",
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "secondary", "tertiary", "outline"],
    },
    size: { control: "inline-radio", options: ["l", "m", "s"] },
    fullWidth: { control: "boolean" },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary", children: "Reserve" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByTestId("ds-button");
    await userEvent.click(btn);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "View Hotel" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Tertiary: Story = {
  args: { variant: "tertiary", children: "Share" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const FullWidth: Story = {
  args: { variant: "primary", size: "l", fullWidth: true, children: "Reserve" },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
};

export const Disabled: Story = {
  args: { variant: "primary", disabled: true, children: "Sold Out", onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByTestId("ds-button");
    await expect(btn).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["primary", "secondary", "tertiary", "outline"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["l", "m", "s"] as const).map((size) => (
            <Button key={size} {...args} variant={variant} size={size}>
              {variant} ({size.toUpperCase()})
            </Button>
          ))}
          <Button {...args} variant={variant} size="m" disabled>
            Disabled
          </Button>
        </div>
      ))}
    </div>
  ),
};
