import figma from "@figma/code-connect";
import { Navbar } from "./Navbar";

figma.connect(
  Navbar,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=150-2325",
  {
    props: {
      mode: figma.enum("Mode", {
        Header: "header",
        HeroSearch: "hero-search",
      }),
      showMiniSearch: figma.boolean("Mini Search"),
    },
    example: ({ mode, showMiniSearch }) => (
      <Navbar mode={mode} showMiniSearch={showMiniSearch} />
    ),
  },
);
