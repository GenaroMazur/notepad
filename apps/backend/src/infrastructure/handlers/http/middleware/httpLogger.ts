import pinoHttp from "pino-http";
import { logger } from "@mi-app/shared";

const isDev = process.env.NODE_ENV !== "production";

// @ts-ignore
export const httpLogger = pinoHttp({
    logger,
    customLogLevel: (_req, res) => {
        if (res.statusCode >= 500) return "error";
        if (res.statusCode >= 400) return "warn";
        return "info";
    },
    customSuccessMessage: (req, res) => {
        return `${req.method} ${req.url} ${res.statusCode}`;
    },
    // En dev solo muestra método, url y status — sin req/res completo
    serializers: isDev
        ? {
            req: (req) => ({ method: req.method, url: req.url }),
            res: (res) => ({ statusCode: res.statusCode }),
        }
        : undefined, // En prod usa los serializers completos de pino
});