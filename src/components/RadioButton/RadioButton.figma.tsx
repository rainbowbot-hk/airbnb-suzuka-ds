import figma from "@figma/code-connect";
import { RadioButton } from "./RadioButton";

figma.connect(
  RadioButton,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=213-1943",
  {
    example: () => (
      <RadioButton
        label="Room type"
        items={[
          { value: "king", label: "King Suite" },
          { value: "tatami", label: "Twin Tatami" },
        ]}
      />
    ),
  },
);
