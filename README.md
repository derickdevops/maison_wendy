# Maison Wendy Restaurant

A new restaurant website inspired by the engineering structure of [Ysairen_project](https://github.com/derickdevops/Ysairen_project), with its own restaurant design and content. Ysairen_project was inspected at main commit `3905873`; its files and GitHub repository were left unchanged.

## What's included

- Next.js App Router, strict TypeScript, React, Tailwind CSS, Motion, and Lucide.
- Full-bleed food photography, a responsive menu, category filtering, dish search, and accessible native dish-detail dialogs.
- A table-request form with browser/server validation, opening-day rules, date/time inputs, party sizes, loading/error states, and configurable email delivery.
- Local fonts, social-sharing artwork, favicon, robots metadata, and a sitemap when a real domain is configured.
- A student Dockerfile exercise, standalone production configuration, health endpoint, and Docker-only instructions. The Dockerfile is intentionally omitted so the student can write it.

## Content to replace before real publication

Maison Wendy is a fictional working name. The menu, FCFA prices, photographs, story, and service hours are illustrative sample content. No real address, phone number, reviews, awards, or establishment history has been invented. The site labels itself as a restaurant concept.

Edit **`data/restaurant.ts`** for all menu entries, contact information, service hours, time slots, currency, locale, and timezone. Add approved restaurant photographs under `public/images/`. Update the matching metadata and artwork names in `app/layout.tsx`, `app/icon.tsx`, `app/opengraph-image.tsx`, and the wordmarks in the page/navigation when renaming the brand.

The sample restaurant accepts requests Tuesday-Sunday for 1-8 guests, up to 90 days ahead. A request does not check live table inventory and is not a confirmed booking. Review proposed hours with the actual restaurant and keep the visible hours, allowed weekdays, and time slots consistent.

## 1. Run locally

Install Node.js 24 LTS, then open a terminal in this project folder:

```bash
npm ci
npm run dev
```

Open [http://localhost:3002](http://localhost:3002). Port 3002 avoids the existing portfolio's port 3000. If occupied, use `npm run dev -- --port 3003`.

Validation and production build:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

The production server defaults to port 3000. `npm run build` automatically runs the postbuild script, which copies public and static files into the standalone output. `npm start` starts that generated server, not the development server. Stop any process using its port, or set `PORT` before starting.

## 2. Configure actual reservation requests

Create a local `.env.local` file based on `.env.example`. Set a real Resend API key, a verified sender in `RESERVATION_FROM_EMAIL`, and the restaurant's actual recipient in `RESERVATION_TO_EMAIL`. Restart the development server.

For a local production run with those variables, Node.js 24 can load them explicitly:

```bash
node --env-file=.env.local .next/standalone/server.js
```

Without all three settings, submitting a valid form returns a clear unavailable error. It does not create a booking or show a false success. With real settings, send a test request and check both the provider dashboard and recipient inbox. Provider acceptance does not guarantee final email delivery, and restaurant staff must reply to confirm the table.

There is no reservation database or public reservation list. The server sends email requests; it does not store them locally. Do not use test messages containing real sensitive information on an HTTP-only training site.

The server applies validation, a 16 KB body limit, same-origin checks, a honeypot, a minimum completion time, and a bounded process-local rate limit of eight requests/minute. The limit resets on restart and is shared by visitors to this one process. A public production deployment needs stronger anti-abuse protection and monitoring.

## 3. Complete the single-stage Dockerfile exercise

Read [the student exercise](docs/dockerfile-exercise.pdf), then create your own `Dockerfile` at the repository root. Use one stage based on Node.js 24 Alpine to install dependencies, build Next.js, and run its standalone server. A single-stage image is easier to learn but larger than a multi-stage image.

The order matters: install dependencies and build first, then set `NODE_ENV=production`. The final process runs as the image's existing non-root `node` user. `PORT=3000` and `HOSTNAME=0.0.0.0` configure the listener. `EXPOSE 3000` only documents that internal port; the run command publishes it.

`.dockerignore` excludes local dependencies, builds, Git metadata, private environment files, and private keys. Never pass email secrets as build arguments or copy them into the image.

## 4. Build and run with Docker

First complete the exercise and create your Dockerfile. Then install/start Docker Desktop with Linux containers, or Docker Engine on Linux. From the folder containing your Dockerfile:

```bash
docker build -t maison-wendy-restaurant:v1 .
docker run -d --name maison-wendy-restaurant -p 4081:3000 --restart unless-stopped maison-wendy-restaurant:v1
```

Open [http://localhost:4081](http://localhost:4081). Host port **4081** maps to container port **3000**, leaving VeloMarket's host port 4080 available. Choose another free host port if needed.

Check the container:

```bash
docker ps
docker logs maison-wendy-restaurant
curl http://localhost:4081/api/health
```

In Windows PowerShell, use `curl.exe` rather than the older `curl` alias when testing with curl. Health checks verify server liveness, not email delivery or table availability. The restart policy does not automatically restart a process merely because its health status becomes unhealthy.

For email-enabled Docker deployment, create an uncommitted `.env.production` with the three provider settings and optional actual `SITE_URL`. Add `--env-file .env.production` before the image name when running the container. On Linux restrict its permissions with `chmod 600 .env.production`.

Example, instead of the basic run command:

```bash
docker run -d --name maison-wendy-restaurant -p 4081:3000 --env-file .env.production --restart unless-stopped maison-wendy-restaurant:v1
```

Do not run both examples with the same container name. To replace an existing container's environment, stop/remove that container intentionally and run it again with the desired options; `docker start` does not change its configuration.

Lifecycle commands:

```bash
docker stop maison-wendy-restaurant
docker start maison-wendy-restaurant
```

Only when intentionally removing it:

```bash
docker stop maison-wendy-restaurant
docker rm maison-wendy-restaurant
```

## 5. Publish to Docker Hub

Replace `YOUR_USERNAME` with your real Docker Hub username. Authenticate interactively; do not put a password into source code.

```bash
docker login
docker tag maison-wendy-restaurant:v1 YOUR_USERNAME/maison-wendy-restaurant:v1
docker push YOUR_USERNAME/maison-wendy-restaurant:v1
```

On another Docker-enabled machine:

```bash
docker pull YOUR_USERNAME/maison-wendy-restaurant:v1
docker run -d --name maison-wendy-restaurant -p 4081:3000 --restart unless-stopped YOUR_USERNAME/maison-wendy-restaurant:v1
```

Private repositories require login on the target machine too. Match image architecture to the target. An amd64 image should run on an x86_64 EC2 instance; an ARM builder targeting x86_64 can build using `docker build --platform linux/amd64 -t maison-wendy-restaurant:v1 .`.

## 6. Ubuntu EC2 training deployment

1. Prepare an Ubuntu x86_64 instance with sufficient memory/disk and your SSH key. AWS resources may incur charges.
2. Restrict SSH TCP 22 to your public IP. For training, allow Custom TCP **4081 from your public IP only** in the Security Group attached to the instance.
3. If Docker is not already installed, install Ubuntu's packaged engine. Do not install competing packages over an existing Docker installation without checking it:

```bash
sudo apt update
sudo apt install -y docker.io
sudo systemctl enable --now docker
```

4. Pull and start the published image:

```bash
sudo docker pull YOUR_USERNAME/maison-wendy-restaurant:v1
sudo docker run -d --name maison-wendy-restaurant -p 4081:3000 --restart unless-stopped YOUR_USERNAME/maison-wendy-restaurant:v1
sudo docker ps
sudo docker logs maison-wendy-restaurant
curl http://localhost:4081/api/health
```

Use `sudo docker login` first for a private image. Add the same `--env-file .env.production` option before the image name if enabling email. Keep populated environment files out of Git and image layers.

5. Open `http://EC2_PUBLIC_IP:4081` from your computer, replacing the placeholder with the instance's current public IPv4 address. `localhost` in your own browser does not point to EC2.
6. To find the public-facing IP from EC2, use `curl -4 https://checkip.amazonaws.com`, or read the EC2 console's Public IPv4 address. A NAT gateway's egress IP is not an inbound address for an instance without its own public IP.

For production, place the app behind an HTTPS reverse proxy, remove the public 4081 rule, and publish only the proxy's ports 80/443. Bind the application's host mapping to loopback when using a host-installed proxy, for example `127.0.0.1:4081:3000`. Set `SITE_URL` to the real HTTPS origin at runtime. For correct canonical/share/sitemap metadata also rebuild with `--build-arg SITE_URL=https://YOUR_REAL_DOMAIN`. Never use a made-up production domain.

## 7. Update the image

Build and publish a new version such as `v2`. Pull it before stopping the current container, then intentionally replace it:

```bash
docker pull YOUR_USERNAME/maison-wendy-restaurant:v2
docker stop maison-wendy-restaurant
docker rm maison-wendy-restaurant
docker run -d --name maison-wendy-restaurant -p 4081:3000 --restart unless-stopped YOUR_USERNAME/maison-wendy-restaurant:v2
```

On EC2, prefix Docker commands with `sudo`. Preserve your env-file and port options. Keep the previous image tag available for rollback. This simple replacement has brief downtime.

## 8. Troubleshooting

- **Port already in use:** pick another free host port, for example `-p 4082:3000`, and browse port 4082. Do not change the internal port just to avoid a host conflict.
- **Name already exists:** inspect `docker ps -a` and decide whether to start or intentionally replace that existing container.
- **Build fails:** verify Node 24, the lock file, sufficient RAM/disk, and `npm ci`. Do not mix package managers.
- **Form unavailable:** provide all three server-only email settings and recreate the container. No request has been sent when this error appears.
- **Date rejected:** Mondays are closed and the request window is 90 days. Check the configured restaurant timezone, allowed weekdays, and actual service slots.
- **Origin rejected:** behind a proxy, set `SITE_URL` to the exact browser origin, including its port where applicable.
- **EC2 browser cannot connect:** check container status/logs, the published port, current public IP, and the attached Security Group's allowed source IP.
- **Images missing:** run the production build including its postbuild step. It copies assets into standalone output.

## Verification and references

Available checks: lint, TypeScript, unit tests, production build, browser workflows, and `/api/health`. Docker execution and real email delivery must be verified on a machine with Docker and actual provider credentials; do not infer success from configuration files alone.

Sources: [Next.js standalone output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output), [Resend email API](https://resend.com/docs/api-reference/emails/send-email), and [Docker Ubuntu installation](https://docs.docker.com/engine/install/ubuntu/).

Photographs are illustrative Unsplash assets, not photographs of an actual Maison Wendy venue or menu. Image IDs: `1555939594-58d7cb561ad1`, `1512621776951-a57141f2eefd`, `1547592180-85f173990554`, `1473093295043-cdd812d0e601`, `1578985545062-69928b1d9587`, `1488477181946-6428a0291777`, and `1517248135467-4c7edcad34c4`. Fonts are bundled locally through Fontsource and retain their package licenses.
