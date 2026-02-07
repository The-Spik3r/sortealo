import type { NextConfig } from "next";
import { validateEnv } from "./lib/env";

validateEnv("production");

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
