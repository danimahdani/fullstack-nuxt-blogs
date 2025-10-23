
# The Blogs

A project which is where im learning about fullstack Nuxt js




## Tech Stack

**Client:** Vue, Nuxt, TailwindCSS, Nuxt UI

**Server:** Drizzle ORM, Postgres, nuxt-auth-utils


## Environment Variables

To run this project, you will need to add the following environment variables to your .env file

`NUXT_SESSION_PASSWORD`

`DATABASE_URL`

`NUXT_OAUTH_GITHUB_CLIENT_ID`

`NUXT_OAUTH_GITHUB_CLIENT_SECRET`

`NUXT_OAUTH_GITHUB_REDIRECT_URL`

`NUXT_OAUTH_BASE_URL`
## Run Locally

Install dependencies

```bash
  yarn install
```

Migration database

```bash
  yarn drizzle:generate
```

```bash
  yarn drizzle:migrate
```

Start the project

```bash
  yarn dev
```

