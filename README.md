# Larissa Ionafa Portfolio

A static portfolio and resume built with Astro, TypeScript, and Tailwind CSS. Profile, experience, and skills are maintained as typed JSON data, while public GitHub repositories are fetched during the build and rendered as project cards.

## Architecture

```mermaid
flowchart TD
    Profile[profile.json] --> Page[Astro page]
    Experience[experience.json] --> Page
    Skills[skills.json] --> Page
    GitHub[GitHub public repositories API] --> Service[Typed GitHub service]
    Service -->|Successful response| Page
    Service -->|Rate limit, network error, or invalid response| Fallback[Verified repository fallback]
    Fallback --> Page
    Page --> Components[Astro components]
    Components --> Static[Static HTML, CSS, and assets]
    Static --> Actions[GitHub Actions build and deploy]
    Actions --> Pages[GitHub Pages]
```

## Requirements

- Node.js 20.19 or newer (the deployment workflow uses Node.js 22)
- npm

## Local Development

```sh
npm ci
npm run dev
```

Astro prints the local development URL in the terminal.

Useful commands:

```sh
npm run check
npm run build
npm run preview
npm run format:check
```

## GitHub Pages Deployment

The workflow at `.github/workflows/deploy.yml` builds and deploys the site when changes are pushed to `main`, or when manually started from the Actions tab.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The Astro configuration uses `/curriculo` as the base path in GitHub Actions and `/` for local development.

## GitHub Project Data

During static generation, `src/services/github.ts` requests public repositories for `y0naha` from the GitHub REST API. Repository descriptions, primary languages, and topics are rendered when present. The service validates the response, applies a request timeout, filters forks and archived repositories, and falls back to a small set of public repositories verified through the GitHub MCP if the API is unavailable or rate-limited. No token is required for this public endpoint.

## Content Updates

Edit the JSON files in `src/data/` to update profile details, work history, and skills. Components in `src/components/` render those data sets. The print stylesheet hides navigation and controls and formats the page for PDF export.
