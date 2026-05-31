import pino from "pino";

const LOG_LEVEL = process.env.LOG_LEVEL || "info";

const transport = pino.transport({
  targets: [
    {
      target: "pino-pretty",
      level: LOG_LEVEL,
      options: {
        colorize: true,
        translateTime: "SYS:standard", // [YYYY-MM-DD HH:mm:ss]
        messageFormat: "{msg}",
        errorLikeObjectKeys: ["err", "stack"],
        customPrettifiers: {},
      },
    }
  ],
});

export const logger = pino(
  {
    level: LOG_LEVEL,
    serializers: {
      err: pino.stdSerializers.err,
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  },
  transport
);
