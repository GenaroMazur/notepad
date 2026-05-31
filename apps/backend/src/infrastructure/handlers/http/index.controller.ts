import { Errback, NextFunction, Request, Response } from "express";
import {
  BadRequestException,
  ForbiddenException,
  MethodNotAllowedException,
  NotFoundException,
  UnautorizedException,
} from "../../../shared/exceptions";
import ControllerBuilder from "../../../shared/utils/controllerBuilder";
import {endpointResponse} from "../../../shared/utils/succes";

export const notFound = ControllerBuilder(async (_: Request, res: Response) => {
  res.statusCode = 404;
  return { message: "URL invalida" }
});

export const errorPage = (
  err: Errback | any,
  _: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res.headersSent) {
    console.error(err);
    return next(err);
  }

  if (err instanceof BadRequestException)
    return endpointResponse({ res, code: 400, message: err.message });
  if (err instanceof UnautorizedException)
    return endpointResponse({ res, code: 401, message: err.message });
  if (err instanceof ForbiddenException)
    return endpointResponse({ res, code: 403, message: err.message });
  if (err instanceof NotFoundException)
    return endpointResponse({ res, code: 404, message: err.message });
  if (err instanceof MethodNotAllowedException)
    return endpointResponse({ res, code: 405, message: err.message });
  if (err.status === 400 && err.type === "entity.parse.failed")
    return endpointResponse({ res, code: 400, message: "JSON invalido" });

  const NODE_ENV = process.env.NODE_ENV;

  console.error(err as Error);
  return endpointResponse({
    res,
    code: 500,
    body: {
      error: NODE_ENV === "development" ? err.message : "Error interno del servidor.",
      stack: NODE_ENV === "development" ? err.stack : null,
    },
  });
};
