import ModelInsert from "@/islands/ModelInsert.tsx";
import { define } from "@/utils.ts";
import { Partial } from "fresh/runtime";
import { fetch_data, getCookie } from "@/utils.ts";
export const handler = define.handlers({
  /*async GET(ctx) {
    const data = await fetch_data({ type: "get_hours", id: ctx.state.id });
    try {
      ctx.state.hours = data.hours;
    } catch (_error) {
      ctx.state.hours = "?";
    }
  },*/
  async POST(ctx) {
    if (!ctx.state.logged_in) {
      return new Response(null, {
        status: 303, // See Other
        headers: { Location: "/" },
      });
    }
    const form = await ctx.req.formData();
    const name = form.get("name")?.toString() ?? "";
    const desc = form.get("desc")?.toString() ?? "";
    const filename = form.get("filename")?.toString() ?? undefined;
    const downloads = 0;
    const uuid = getCookie(ctx, "uuid");
    const j = {
      type: "add_model",
      name,
      desc,
      filename,
      downloads
    };
    const headers = new Headers();
    const res = await fetch_data(j);
    //console.log(res);

    if (res.message == "Invalid") {
      headers.set("location", ctx.route + "?error=true");
    } else {
      headers.set("location", "/models");
    }

    return new Response(null, {
      status: 303, // See Other
      headers,
    });
  },
});

export default define.page((ctx) => {
  let message = "";
  const param = ctx.url.searchParams.toString();
  if (param == "error=true") {
    message = "Dados invalidos";
  }
  //Only render the new content
  return (
    <Partial name="docs-content">
      <div className="flex flex-col items-center">
        <ModelInsert
          uuid={ctx.state.uuid}
          message={message}
          loggedin={ctx.state.logged_in}
        >
        </ModelInsert>
      </div>
    </Partial>
  );
});
