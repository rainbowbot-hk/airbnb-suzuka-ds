import figma from "@figma/code-connect";
import { Toggle } from "./Toggle";

figma.connect(
  Toggle,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=218-1869",
  {
    props: {
      checked: figma.enum("State", {
        On: true,
        Off: false,
      }),
      label: figma.string("Label"),
    },
    example: ({ checked, label }) => <Toggle checked={checked} label={label} />,
  },
);
