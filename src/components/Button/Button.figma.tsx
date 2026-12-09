import figma from "@figma/code-connect";
import { Button } from "./Button";

figma.connect(
  Button,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=67-1332",
  {
    props: {
      variant: figma.enum("Type", {
        Primary: "primary",
        Secondary: "secondary",
        Tertiary: "tertiary",
      }),
      size: figma.enum("Size", {
        L: "l",
        M: "m",
        S: "s",
      }),
      hasIcon: figma.boolean("Has icon"),
      children: figma.string("Label"),
    },
    example: ({ variant, size, hasIcon, children }) => (
      <Button variant={variant} size={size} hasIcon={hasIcon}>
        {children}
      </Button>
    ),
  },
);
