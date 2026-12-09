import figma from "@figma/code-connect";
import { Checkbox } from "./Checkbox";

figma.connect(
  Checkbox,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=209-1419",
  {
    props: {
      disabled: figma.boolean("Disabled"),
      label: figma.string("Label"),
    },
    example: ({ disabled, label }) => <Checkbox disabled={disabled} label={label} />,
  },
);
