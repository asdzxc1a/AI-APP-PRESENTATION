/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@cook-clone/contracts",
    "@cook-clone/parity-spec",
    "@cook-clone/ui"
  ]
};

export default nextConfig;

