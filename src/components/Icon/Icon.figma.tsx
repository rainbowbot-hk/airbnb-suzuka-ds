import figma from "@figma/code-connect";
import { Icon } from "./Icon";

figma.connect(
  Icon,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=234-3911",
  {
    example: () => <Icon name="search" size="md" />,
  },
);
