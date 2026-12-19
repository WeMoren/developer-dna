# Developer DNA

**Understand your GitHub presence beyond the numbers.**

Developer DNA is a web application that transforms public GitHub profile and repository data into a visual developer profile. It explores programming languages, repository topics, project types, and repository update patterns to help developers better understand their public development footprint.

Built for the **Codyza Developer Community** as a claimed Weekend Build bounty.

## Features

- **GitHub Profile Search** — Explore developers using public GitHub usernames.
- **Programming Language Analysis** — Discover the most common programming languages across retrieved repositories.
- **Repository Topics** — Identify recurring topics and technologies.
- **Project Type Classification** — Categorize projects into Web Applications, APIs & Backend, Mobile Applications, Libraries & Packages, Developer Tools, and Other Projects.
- **Visual Developer DNA** — View a consolidated snapshot of languages, topics, project types, and recent repository updates.
- **Repository Activity** — Explore repository update patterns across different time periods.
- **GitHub Journey** — View account age and GitHub join date.
- **Top Repositories** — Discover repositories with the highest star counts.
- **Repository Explorer** — Search and sort repositories by stars or recent updates.
- **Developer Comparison** — Compare two public GitHub profiles using repository counts, followers, following, and total stars.

## Technology Stack

- React
- Vite
- JavaScript
- CSS
- GitHub REST API

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/WeMoren/developer-dna.git
```

Navigate into the project:

```bash
cd developer-dna
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite.

## Understanding the Data

Developer DNA uses publicly available GitHub information.

- Repository analysis retrieves up to 100 recently updated repositories per developer.
- Language statistics count repositories by their primary language, not lines of code.
- Project types are estimated using repository names, descriptions, and topics. Classification may not always reflect a project's full purpose.
- Activity patterns are based on repository update dates, not verified coding sessions or commit frequency.
- Unauthenticated public GitHub API requests generally cannot access private repository information.
- GitHub activity and repository statistics do not determine a developer's professional ability or overall skill.

## Project Purpose

Developer DNA explores how publicly available developer data can be transformed into meaningful visual insights, helping developers understand their GitHub presence beyond basic profile statistics.

## Bounty Information

- **Platform:** Codyza
- **Bounty:** Developer DNA
- **Category:** Weekend Build
- **Reward:** +350 XP

## Credits

Built by **Uwem Umoren**.

**Powered by Codyza.**

---

*Developer DNA — Discover your developer identity.*