/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{ source: "/app.html", headers: [{ key: "Cache-Control", value: "no-store, must-revalidate" }] }];
  },
};
export default nextConfig;
