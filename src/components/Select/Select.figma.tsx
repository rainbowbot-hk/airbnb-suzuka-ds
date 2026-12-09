import figma from "@figma/code-connect";
import { Select } from "./Select";

figma.connect(
  Select,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=237-2184",
  {
    props: {
      label: figma.string("Label"),
    },
    example: ({ label }) => (
      <Select
        label={label}
        items={[
          { value: "suzuka", label: "Suzuka Circuit Area" },
          { value: "nagoya", label: "Nagoya Station" },
        ]}
      />
    ),
  },
);
