import { createRequire } from "node:module";
import path from "node:path";
import { Router } from "express";

const require = createRequire(import.meta.url);
const swaggerUiDir = path.dirname(
  require.resolve("swagger-ui-dist/swagger-ui-bundle.js"),
);
const docsDir = path.resolve(import.meta.dirname, "../../docs");

// Asset URLs are absolute, so the page works at both /docs and /docs/.
const page = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Mediateka API</title>
    <link rel="stylesheet" href="/docs/swagger-ui.css" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="/docs/swagger-ui-bundle.js"></script>
    <script>
      window.ui = SwaggerUIBundle({
        url: "/docs/openapi.yaml",
        dom_id: "#swagger-ui",
      });
    </script>
  </body>
</html>
`;

// sendFile gets a root, so its dotfile check covers only the file name: a
// folder whose name starts with a dot in the project path still works.
// Only the addresses the page needs: any other address under /docs falls
// through to the "Route not found" handler.
export const docsRouter = Router();

docsRouter.get("/", (_req, res) => {
  res.type("html").send(page);
});

docsRouter.get("/openapi.yaml", (_req, res) => {
  res.type("application/yaml").sendFile("openapi.yaml", { root: docsDir });
});

for (const file of ["swagger-ui.css", "swagger-ui-bundle.js"]) {
  docsRouter.get(`/${file}`, (_req, res) => {
    res.sendFile(file, { root: swaggerUiDir });
  });
}
