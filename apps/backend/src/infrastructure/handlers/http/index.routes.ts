import controllerBuilder from "../../../shared/utils/controllerBuilder";
import {Router, IRouter} from "express";

const indexRouter:IRouter = Router();

indexRouter.get("/", controllerBuilder(() => ({ message: "OK!" })));

export default indexRouter;
