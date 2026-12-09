import figma from "@figma/code-connect";
import { StayCard } from "./StayCard";

figma.connect(
  StayCard,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=129-1355",
  {
    props: {
      variant: figma.enum("Variant", {
        Listing: "listing",
        Sleep: "sleep",
      }),
      title: figma.string("Title"),
      subtitle: figma.string("Subtitle"),
    },
    example: ({ variant, title, subtitle }) => (
      <StayCard
        variant={variant}
        title={title}
        subtitle={subtitle}
        imageSrc="/images/suzuka-circuit-suite.jpg"
      />
    ),
  },
);
