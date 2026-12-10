import { Card } from "../components/Card.tsx";
import { define } from "../utils.ts";
import { Partial } from "fresh/runtime";
export default define.page(() => {
  // Only render the new content
  return (
    <Partial name="docs-content">
      <div class="m-2 flex not-lg:flex-col">
        <Card
          image="/EruuClaymieThumb.png"
          link="/api/model/EruuClaymie"
          text="Eruu Claymie"
          subtext="No face shapekeys, it's beyond my ability for now"
          button_text="Download"
        >
        </Card>
      </div>
    </Partial>
  );
});
