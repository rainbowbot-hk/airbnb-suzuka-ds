import figma from "@figma/code-connect";
import { Dropdown } from "./Dropdown";

figma.connect(
  Dropdown,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=233-1865",
  {
    props: {
      label: figma.string("Label"),
      disabled: figma.boolean("Disabled"),
    },
    example: ({ label, disabled }) => (
      <Dropdown
        label={label}
        disabled={disabled}
        items={[
          { value: "2", label: "2 guests" },
          { value: "4", label: "4 guests" },
        ]}
      />
    ),
  },
);
