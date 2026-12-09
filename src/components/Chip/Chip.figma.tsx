import figma from "@figma/code-connect";
import { Chip } from "./Chip";

figma.connect(
  Chip,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=169-1479",
  {
    props: {
      selected: figma.enum("Selected", {
        On: true,
        Off: false,
      }),
      children: figma.string("Label"),
    },
    example: ({ selected, children }) => <Chip selected={selected}>{children}</Chip>,
  },
);
