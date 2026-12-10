// deno-lint-ignore-file no-unused-vars
import { HttpError, page } from "fresh";
import { define, fetch_data } from "../../../utils.ts";

interface Data {
  data: { link: string; downloads: number; };
}

export const handler = define.handlers({
  async GET(ctx) {
    const j = {
      type: "getmodel",
      name: ctx.params.name
    };
    const data = await fetch_data(j);
    if (!data) {
      throw new HttpError(404);
    }
    return page({ data });
  },
});

export default define.page<typeof handler>(({ data }) => {
  const url = "0; url=" + data.data.link;
  return (
    <head>
      <meta http-equiv="refresh" content={url}/>
    </head>
    
  );
});