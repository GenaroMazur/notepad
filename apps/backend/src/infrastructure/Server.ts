import {Server as http} from "http";
import express, {Application} from "express";
import helmet from "helmet";
import cors from "cors";
import {logger} from "@mi-app/shared/logger";
import {httpLogger} from "./handlers/http/middleware/httpLogger";

export default class Server {
    public readonly http: http;
    public readonly application: Application;

    constructor(private readonly PORT: number) {
        this.http = new http();
        this.application = express();

        this.application.use(httpLogger);
        this.application.use(express.json());
        this.application.use(express.urlencoded({extended: true}));
        this.application.use(cors());
        this.application.use(
            helmet({
                contentSecurityPolicy: false, // Disable CSP for simplicity, adjust as needed
                crossOriginEmbedderPolicy: false, // Disable COEP for simplicity, adjust as needed
                crossOriginOpenerPolicy: false, // Disable COOP for simplicity, adjust as needed
                crossOriginResourcePolicy: false, // Disable CORP for simplicity, adjust as needed
                referrerPolicy: {policy: "no-referrer"}, // Set a default referrer policy
                xssFilter: true, // Enable XSS filter
                xPoweredBy: false,
            })
        );
        logger.debug(`Server initialized on port ${this.PORT}`);
    }

    public start(): Promise<void> {
        logger.debug(`Starting server on port ${this.PORT}`);

        this.http.on("request", this.application);
        return new Promise<void>((res) => {
            this.http.listen(this.PORT, () => {
                logger.info(`Server is listening on port ${this.PORT}`);
                res();
            });
        });
    }

    public stop(): Promise<void> {
        logger.debug(`Stopping server on port ${this.PORT}`);

        return new Promise<void>((res) => {
            this.http.close(() => {
                logger.info(`Server has stopped on port ${this.PORT}`);
                res();
            });
        });
    }
}
