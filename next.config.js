/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  // `next build` writes a fully static site to out/.
  output: "export",
  // Tells /admin which blipps run an old version.
  env: { BLIPP_VERSION: (process.env.GITHUB_SHA ?? "lokal").slice(0, 7) },
};
