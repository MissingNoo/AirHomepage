import { Db, Int32, MongoClient } from "mongodb";
import { compare, hash } from "bcrypt";
import { debug } from "./main.ts";
interface ModelData {
  name: string;
  filename: string;
  desc: string;
  downloads: number;
}
interface LoginData {
  id: number;
  username: string;
  password: string;
  uuid: string;
  base_hours: number;
  base_minutes: number;
  totalhours: string;
  expected_pay: string;
  folga: string;
  escala: string;
}
const client = new MongoClient("mongodb://127.0.0.1:27017");
client.connect();
function connect_db() {
  const db = client.db("BH");
  return db;
}

// deno-lint-ignore no-explicit-any
function log(msg: any) {
  if (debug) {
    console.log(msg);
  }
}

export async function register_user(
  username: string,
  password: string,
  idd: number,
  folga: string,
  escala: string,
) {
  const db: Db = connect_db();
  const users = db.collection<LoginData>("users");
  const user = await users.findOne({ username: username });
  const userbyidd = await users.findOne({ id: idd });
  if (!user && !userbyidd) {
    const pwd = await hash(password, 10);
    users.insertOne({
      id: idd,
      base_hours: 0,
      base_minutes: 0,
      password: pwd.toString(),
      totalhours: "",
      username: username,
      uuid: crypto.randomUUID(),
      expected_pay: "",
      folga: folga,
      escala: escala,
    });
    return { message: "Registered" };
  }
  return { message: "Username exists" };
}

export async function verify_login(username: string, password: string) {
  /*hash("33d74eef94", 10, (err, res) => {
    log(res);
  })*/
  const db: Db = connect_db();
  const users = db.collection<LoginData>("users");
  const user = await users.findOne({ username: username });
  if (user) {
    if (await compare(password, user.password)) {
      return {
        message: "sucess",
        uuid: user.uuid,
        id: user.id,
        folga: user.folga,
        escala: user.escala,
      };
    } else {
      return { message: "Invalid password" };
    }
  }
  return { message: "Invalid username" };
}

export async function get_model(name: string) {
  const db: Db = connect_db();
  const models = db.collection<ModelData>("Models");
  const model = await models.findOne({ name: name });
  if (model) {
    const filter = {
      name: model.name,
    };
    models.updateOne(filter, {
      $set: {
        downloads: model.downloads + 1,
      },
    });
    return {
      message: "sucess",
      filename: model.filename,
      downloads: model.downloads,
    };
  } else {
    return { message: "Invalid model" };
  }
}

export async function add_model(data: ModelData) {
  const db: Db = connect_db();
  const models = db.collection<ModelData>("Models");
  await models.insertOne({
    name : data.name,
    filename:data.filename,
    downloads:0,
    desc:data.desc
  });
  /*const model = await models.findOne({ name: name });
  if (model) {
    const filter = {
      name: model.name,
    };
    models.updateOne(filter, {
      $set: {
        downloads: model.downloads + 1,
      },
    });
    return {
      message: "sucess",
      link: model.link,
      downloads: model.downloads,
    };
  } else {
    return { message: "Invalid model" };
  }*/
}
