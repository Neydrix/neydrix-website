import { networkInterfaces } from "node:os";

// Lets phones on your Wi-Fi use `npm run dev` (development only; production ignores this).
const lanAddresses = Object.values(networkInterfaces()).flat().filter((n) => n && !n.internal && n.family === "IPv4").map((n) => n.address);

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

export default {
  ...(process.env.NEXT_STANDALONE === "1" ? { output: "standalone" } : {}),
  poweredByHeader: false,
  allowedDevOrigins: lanAddresses,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
};
