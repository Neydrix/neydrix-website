# NEYDRIX

## Run with Docker

Use Docker Desktop on macOS or Windows, or Docker Engine with the Compose plugin on Linux. Use Linux containers.

```sh
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). Stop the app with `docker compose down`. If port 3000 is already in use, set `WEB_PORT=3100` in a local `.env` file next to `compose.yaml` and use port 3100 instead.

No credentials are required. The homepage uses its built-in laptop model by default. To use a custom model, set `NEXT_PUBLIC_MODEL_URL` in the local `.env` file and rebuild. Use a publicly accessible URL; it is embedded in the browser bundle.

## Check on a phone

1. Connect the phone and Docker host to the same Wi-Fi network.
2. Open `http://<host-LAN-IP>:3000` on the phone, substituting your published port if needed. Use the computer's LAN IP, not `localhost`, and allow the port through the host firewall on your trusted network.
3. Check the homepage in portrait and landscape, then open Services, Work, and Founders. Try the Work preview switch and the footer's email and phone links.

Modern Safari, Chrome, Firefox, and Edge are recommended. The homepage uses its lighter 3D mode on narrow and smaller touch displays, with a static illustration if WebGL cannot start. Browser features such as clipboard copying may need HTTPS on a phone; use a TLS-enabled reverse proxy for public hosting rather than exposing the container directly.

## Themes, background and security

- Dark is the default theme; a visitor's light choice is remembered. Theme styles are in `app/theme.css`; the star/snow background is in `components/extras/`.
- Before deploying, set `NEXT_PUBLIC_SITE_URL` to your real domain (used by the sitemap, robots.txt and link previews).
- `proxy.ts` sends a per-request Content Security Policy, so pages are rendered on the server for each request (they cannot be exported as static files). Add any new external script, image or API origin there.
- Review the Privacy and Terms pages, and renew the `Expires` date in `public/.well-known/security.txt` every year.
- To judge speed on a phone, use a production run (`npm run build && npm start`), not `npm run dev`, which is much slower.
