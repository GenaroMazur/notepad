import "dotenv/config"
import {CloseProcessCallback} from "./shared/utils/closeProcess";
import Core from "./infrastructure/Core";
import Server from "./infrastructure/Server";
import getEnv from "@mi-app/shared/getEnv";

const core = Core.instance

process.on("unhandledRejection", CloseProcessCallback(core));
process.on("uncaughtException", CloseProcessCallback(core));
process.on("SIGINT", CloseProcessCallback(core));
process.on("SIGTERM", CloseProcessCallback(core));

const PORT = getEnv("PORT")

const server = new Server(Number(PORT))

core.serverExpress = server

import indexRouter from "./infrastructure/handlers/http/index.routes";

server.application.use(indexRouter)

core.start().catch(e => {
    CloseProcessCallback(core)(e)
})