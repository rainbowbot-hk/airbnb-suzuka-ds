import figma from "@figma/code-connect";
import { Tile } from "./Tile";

figma.connect(
  Tile,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=234-2853",
  {
    props: {
      selected: figma.boolean("Selected"),
      children: figma.string("Label"),
    },
    example: ({ selected, children }) => (
      <Tile variant="selectable" selected={selected}>
        {children}
      </Tile>
    ),
  },
);
