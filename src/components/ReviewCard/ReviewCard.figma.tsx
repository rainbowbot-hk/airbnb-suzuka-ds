import figma from "@figma/code-connect";
import { ReviewCard } from "./ReviewCard";

figma.connect(
  ReviewCard,
  "https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=174-1464",
  {
    props: {
      mode: figma.enum("Mode", {
        Comment: "comment",
        Scale: "scale",
      }),
      author: figma.string("Author"),
      date: figma.string("Date"),
      comment: figma.string("Comment"),
    },
    example: ({ mode, author, date, comment }) => (
      <ReviewCard mode={mode} author={author} date={date} comment={comment} />
    ),
  },
);
