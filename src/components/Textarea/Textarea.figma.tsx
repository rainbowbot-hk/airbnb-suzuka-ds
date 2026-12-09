import figma from "@figma/code-connect";
import { Textarea } from "./Textarea";

figma.connect(
  Textarea,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=208-2718",
  {
    props: {
      label: figma.string("Label"),
      placeholder: figma.string("Placeholder"),
    },
    example: ({ label, placeholder }) => (
      <Textarea label={label} placeholder={placeholder} />
    ),
  },
);
