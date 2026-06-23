import { createSeoEngine } from "./dist/index.js";

const engine = createSeoEngine({
  siteName: "SEO Engine Demo",
});

console.log(
  engine.generate({
    title: "Home Page",
    description: "Welcome to my app",
    url: "https://example.com",
  }),
);
