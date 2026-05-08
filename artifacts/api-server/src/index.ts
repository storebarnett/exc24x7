import app from "./app";
import { logger } from "./lib/logger";

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const ADMIN_EMAIL = process.env["ADMIN_EMAIL"] ?? "admin@excellence24x7.com";

app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }

  logger.info({ port }, "Server listening");
  logger.info(
    {
      adminUrl: "/admin",
      adminEmail: ADMIN_EMAIL,
      credentialSource: process.env["ADMIN_EMAIL"] ? "environment variables" : "built-in defaults",
      changeCredentials: "Set ADMIN_EMAIL and ADMIN_PASSWORD environment variables to override defaults",
      rateLimiting: "10 attempts per 15 minutes (disabled in development)",
    },
    "Admin panel configured",
  );
});
