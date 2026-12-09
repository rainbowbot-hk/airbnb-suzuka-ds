import figma from "@figma/code-connect";
import { Card } from "./Card";

figma.connect(
  Card,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=238-2378",
  {
    example: () => <Card>Suzuka Circuit View Hotel</Card>,
  },
);
