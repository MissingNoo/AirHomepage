import { add_model, get_model, register_user, verify_login } from "./mongo.ts";
import { db_port } from "../settings.ts";
export const debug = Deno.args[0] == "--debug";
async function handler(request: Request): Promise<Response> {
  if (request.method === "POST") {
    try {
      const data = await request.json(); // Assuming JSON body
      if (debug) {
        console.log(data.toString());
      }
      switch (data.type) {
        case "login": {
          /*hash(data.password, 10, (_err:any, hash:string) => {
            console.log("hash: " + hash)
          })*/
          //console.log("Received POST data:", data);
          const res = await verify_login(data.username, data.password);
          return new Response(JSON.stringify(res), {
            headers: { "Content-Type": "application/json" },
            status: 200,
          });
        }

        case "register": {
          //console.log("Received POST data:", data);
          await register_user(
            data.username,
            data.password,
            parseInt(data.idd),
            data.folga,
            data.escala,
          );
          const res = await verify_login(data.username, data.password);
          return new Response(JSON.stringify(res), {
            headers: { "Content-Type": "application/json" },
            status: 200,
          });
        }

        case "getmodel": {
          const res = await get_model(data.name);
          console.log(data.name);
          return new Response(JSON.stringify(res), {
            headers: { "Content-Type": "application/json" },
            status: 200,
          });
        }

        case "add_model": {
          const res = await add_model(data);
          return new Response(JSON.stringify({message : "sucess"}), {
            headers: { "Content-Type": "application/json" },
            status: 200,
          });
        }

        default: {
          console.log(data.toString());
          return new Response(JSON.stringify({ "message": "unknown" }), {
            headers: { "Content-Type": "application/json" },
            status: 200,
          });
        }
      }
    } catch (_error) {
      return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
        headers: { "Content-Type": "application/json" },
        status: 400,
      });
    }
  } else {
    return new Response("Hello, Deno!", { status: 200 });
  }
}

Deno.serve({ port: db_port }, handler);
