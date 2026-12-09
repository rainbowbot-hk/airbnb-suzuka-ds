import figma from "@figma/code-connect";
import { ContentSwitcher } from "./ContentSwitcher";

figma.connect(
  ContentSwitcher,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=237-2219",
  {
    example: () => (
      <ContentSwitcher
        items={[
          { id: "stays", label: "Stays" },
          { id: "experiences", label: "Experiences" },
        ]}
      />
    ),
  },
);
