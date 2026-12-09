import figma from "@figma/code-connect";
import { Link } from "./Link";

figma.connect(
  Link,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=238-2309",
  {
    props: {
      children: figma.string("Label"),
    },
    example: ({ children }) => <Link href="#">{children}</Link>,
  },
);
