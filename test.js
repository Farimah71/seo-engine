import { createSeoEngine } from "./dist/index.js";

const engine = createSeoEngine();

console.log(
  engine.generate({
    title: "My App",
    description: "Best app ever",
    url: "https://example.com",
    image: "https://example.com/img.png",
  }),
);
