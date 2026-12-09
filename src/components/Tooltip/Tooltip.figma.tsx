import figma from "@figma/code-connect";
import { Tooltip } from "./Tooltip";

figma.connect(
  Tooltip,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=235-2931",
  {
    props: {
      align: figma.enum("Position", {
        Top: "top",
        Bottom: "bottom",
        Left: "left",
        Right: "right",
      }),
      label: figma.string("Text"),
    },
    example: ({ align, label }) => (
      <Tooltip align={align} label={label}>
        <span>Info</span>
      </Tooltip>
    ),
  },
);
