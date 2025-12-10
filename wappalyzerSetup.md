# Wappalyzer Self-Hosted Setup (Coolify)

This guide explains how to deploy a self-hosted Wappalyzer API on Coolify for tech stack detection.

## Prerequisites

- A Coolify instance running
- A domain pointed to your Coolify server (e.g., `wappalyzer.yourdomain.com`)

## Step 1: Create New Service in Coolify

1. Log into your Coolify dashboard
2. Navigate to your project
3. Click **Add New Resource** → **Docker Compose**

## Step 2: Docker Compose Configuration

Paste the following configuration:

```yaml
version: '3.8'

services:
  wappalyzer:
    image: AuroraInteractive/wappalyzer-api:latest
    container_name: wappalyzer-api
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
```

## Step 3: Configure Domain & SSL

In Coolify settings for this service:

| Setting | Value |
|---------|-------|
| Domain | `wappalyzer.yourdomain.com` |
| Port | `3000` |
| SSL | Enable (Let's Encrypt) |

Click **Deploy** and wait for the container to start.

## Step 4: Verify Deployment

Test the API is working:

```bash
# Health check
curl https://wappalyzer.yourdomain.com/health

# Test extraction
curl -X POST https://wappalyzer.yourdomain.com/extract \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

Expected response:

```json
{
  "urls": {
    "https://example.com": {
      "status": 200
    }
  },
  "technologies": [
    {
      "name": "Example Technology",
      "categories": [{"id": 1, "slug": "cms", "name": "CMS"}],
      "confidence": 100,
      "version": "1.0"
    }
  ]
}
```

## Step 5: Configure Lead Magnet App

Create `.env.local` in your project root:

```env
WAPPALYZER_API_URL="https://wappalyzer.yourdomain.com"
```

No API key is needed for self-hosted instances.

## API Reference

### POST /extract

Analyzes a URL and returns detected technologies.

**Request:**

```json
{
  "url": "https://example.com"
}
```

**Response:**

```json
{
  "urls": {
    "https://example.com": {
      "status": 200
    }
  },
  "technologies": [
    {
      "name": "WordPress",
      "slug": "wordpress",
      "categories": [
        {"id": 1, "slug": "cms", "name": "CMS"}
      ],
      "confidence": 100,
      "version": "6.4",
      "icon": "WordPress.svg",
      "website": "https://wordpress.org"
    },
    {
      "name": "Google Analytics",
      "slug": "google-analytics",
      "categories": [
        {"id": 10, "slug": "analytics", "name": "Analytics"}
      ],
      "confidence": 100
    }
  ]
}
```

### GET /health

Health check endpoint.

**Response:** `200 OK`

## Troubleshooting

### Container won't start

Check logs in Coolify dashboard. Common issues:
- Port 3000 already in use
- Insufficient memory (needs ~512MB)

### Timeout errors

Some websites take longer to analyze. The app has a 60-second timeout. For very slow sites, you may need to increase this in `src/lib/services/wappalyzer.ts`.

### Empty technologies array

This can happen if:
- The website blocks automated requests
- The URL is invalid or unreachable
- The site uses no detectable technologies

## Resource Usage

| Resource | Typical Usage |
|----------|---------------|
| Memory | ~300-500MB |
| CPU | Low (spikes during analysis) |
| Disk | Minimal |

## Alternative Docker Images

If `AuroraInteractive/wappalyzer-api` doesn't work, try:

```yaml
# Option 2: Hunter.io fork
image: AuroraInteractive/wappalyzer-api:latest

# Option 3: Build from source
# See: https://github.com/AliasIO/wappalyzer
```

## Security Notes

- The API is open (no authentication) - only expose to trusted networks or add authentication via Coolify/reverse proxy
- Consider IP whitelisting if exposed to the internet
- The API only reads websites, it doesn't store any data
