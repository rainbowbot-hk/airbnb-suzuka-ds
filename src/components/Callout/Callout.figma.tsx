import figma from "@figma/code-connect";
import { Callout } from "./Callout";

figma.connect(
  Callout,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=144-1886",
  {
    props: {
      variant: figma.enum("Type", {
        RareFind: "highlight",
        Cancellation: "subtle",
      }),
      title: figma.string("Title"),
      description: figma.string("Description"),
    },
    example: ({ variant, title, description }) => (
      <Callout variant={variant} title={title} description={description} />
    ),
  },
);
