import type { NextConfig } from "next";

// GitHub Pages serves this repo under /<repo-name>; the deploy workflow sets BASE_PATH.
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default config;
