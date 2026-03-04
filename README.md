# DevMatch — NestJS Tutorial

A small sample REST API built while following the [freeCodeCamp Beginner NestJS course](https://www.freecodecamp.org/). It covers the core building blocks of NestJS through a simple **Profiles** resource.

## What it covers

- Modules, Controllers, and Services
- In-memory data store (no database)
- DTO validation with `class-validator`
- Guards (stub example on the DELETE route)
- UUID path params with `ParseUUIDPipe`

## API

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/profiles` | List all profiles |
| GET | `/profiles/:id` | Get a profile by UUID |
| POST | `/profiles` | Create a profile |
| PUT | `/profiles/:id` | Update a profile |
| DELETE | `/profiles/:id` | Delete a profile |

### Profile shape

```json
{
  "name": "string (3–100 chars)",
  "description": "string (10–100 chars)"
}
```

## Setup

```bash
npm install
npm run start:dev
```

Server runs on `http://localhost:3000` by default.

## Scripts

| Script | Description |
|--------|-------------|
| `start:dev` | Watch mode |
| `build` | Compile to `dist/` |

