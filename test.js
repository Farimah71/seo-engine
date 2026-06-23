import { createSeoEngine } from "./dist/index.js";

const engine = createSeoEngine();

console.log(
  engine.generate({
    title: "Hello",
    description: "Test SEO",
  }),
);
