import figma from "@figma/code-connect";
import { ReservationCard } from "./ReservationCard";

figma.connect(
  ReservationCard,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=129-1355",
  {
    props: {
      mode: figma.enum("Mode", {
        Booking: "booking",
        Confirmation: "confirmation",
      }),
    },
    example: ({ mode }) => (
      <ReservationCard
        mode={mode}
        nightlyPrice="$380"
        rating="4.96"
        reviewCount={318}
        lineItems={[
          { label: "$420 x 4 nights", amount: "$1,680" },
          { label: "Early F1 fan discount", amount: "-$260", isDiscount: true },
          { label: "Cleaning & circuit shuttle", amount: "$100" },
        ]}
        totalLabel="Total (USD)"
        totalAmount="$1,520"
      />
    ),
  },
);
