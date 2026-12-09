import figma from "@figma/code-connect";
import { TextInput } from "./TextInput";

figma.connect(
  TextInput,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=208-2159",
  {
    props: {
      label: figma.string("Label"),
      placeholder: figma.string("Placeholder"),
    },
    example: ({ label, placeholder }) => (
      <TextInput label={label} placeholder={placeholder} />
    ),
  },
);
