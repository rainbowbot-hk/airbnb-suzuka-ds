import figma from "@figma/code-connect";
import { Tabs } from "./Tabs";

figma.connect(
  Tabs,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=229-2214",
  {
    example: () => (
      <Tabs
        items={[
          { id: "overview", label: "Overview", content: "Hotel details" },
          { id: "reviews", label: "Reviews", content: "Guest reviews" },
        ]}
      />
    ),
  },
);
