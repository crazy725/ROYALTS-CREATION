
import { mkdir, copyFile } from "node:fs/promises";
import { join } from "node:path";

const routes = [
  "about",
  "services",
  "our-works",
  "contact",
  "work-together",
];

for (const route of routes) {
  const routeDir = join("dist", route);

  await mkdir(routeDir, { recursive: true });
  await copyFile(
    join("dist", "index.html"),
    join(routeDir, "index.html")
  );

  console.log(`Generated route: /${route}/`);
}

console.log("All routes generated successfully.");
