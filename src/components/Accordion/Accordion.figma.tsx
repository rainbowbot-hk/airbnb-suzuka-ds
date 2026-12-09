import figma from "@figma/code-connect";
import { Accordion } from "./Accordion";

figma.connect(
  Accordion,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=208-3237",
  {
    props: {
      disabled: figma.boolean("Disabled"),
    },
    example: ({ disabled }) => (
      <Accordion
        disabled={disabled}
        items={[
          {
            id: "faq-1",
            title: "Can I cancel my F1 weekend booking?",
            content: "Free cancellation up to 5 days before check-in.",
          },
        ]}
      />
    ),
  },
);
