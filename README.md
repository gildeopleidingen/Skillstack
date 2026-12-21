# Skillstack

> SkillStack is an innovative learning platform that executes student code in a secure sandbox and provides immediate, targeted feedback. It combines adaptive learning paths (learning → practicing → quests) with game elements and a leaderboard to boost motivation and a sense of ownership.
> This project is powered by Gilde Opleidingen ICT College and Comenius Teaching Fellows


## TODO 20261221 discussion

Assignment we need programming languages
at the quest we need tech

We want introduction quest.
 - programmeer principes
 - design patronen etc..


## Dependencies
Minimum Node.js version > 22
Minimum Postgres version > 18

## Setup

Copy the .env_example to .env and change configuration.

Install dependencies by using:
```bash
npm install --force
```

### Database

After creating the .env file with the right database URL.


Generate Prisma client
```bash
npx prisma generate
```
You can create the database with the command:
```bash
npx prisma db push
```



To Seed the database with test rows:

```bash
 npx prisma db seed
```
To create a new migration (after changing .prisma files in prisma folder)

```bash
npx prisma migrate dev --name rename_exercises_to_assessments --create-only
```

To validate the changes:

```bash
npx prisma validate
```

To create the new migration and apply it:

```bash
npx prisma migrate dev
```
#### Windows database postgresql installation

```sql
CREATE USER jafer WITH PASSWORD '**********';

 CREATE DATABASE skillstack;

 GRANT ALL PRIVILEGES ON DATABASE "skillstack" to jafer;

 GRANT USAGE, CREATE ON SCHEMA public TO jafer;
 ALTER USER jafer CREATEDB;
```

#### Linux database postgresql installation

Linux as root:

```bash
apt install postgresql postgresql-client

su - postgres
createuser --pwprompt rayit
Enter password for new role: 
Enter it again: 
createdb -O rayit skillstack

```

Gentoo as root:

```bash
emerge --ask dev-db/postgresql

emerge --config dev-db/postgresql:18 

systemctl start postgresql-18.service 

systemctl enable postgresql-18.service 

su - postgres
psql 

postgres=# CREATE ROLE rayit WITH LOGIN PASSWORD '****';
CREATE ROLE
postgres=# CREATE DATABASE skillstack WITH OWNER rayit;
CREATE DATABASE

```

#### Quick reference commands 

see: npm run 

### Used by Auth

AUTH_SECRET=21c8409eb12f7c2e0d74fe8a61b8ec362d5926c40a758ef204...

### GitHub OAuth App credentials

AUTH_GITHUB_ID=Ov23lipfbFJQzLspBO3t
AUTH_GITHUB_SECRET=...

### URL used by Auth.js to construct callbacks

#### Example: http://localhost:3000

AUTH_URL=http://localhost:3000


## Design stuff

Using shadcn.

https://ui.shadcn.com/docs

To add extra features use for example:
```bash
npx shadcn@latest add dropdown-menu

npx shadcn@latest add sonner    
```

## TDD  (tests)

- Vitest for unit and integration tests (*.test.ts files)
- React Testing Library (Jest) for client components
- Playwright for full browser tests (*.spec.ts files)

### Vitest (unit and integration testing)
Run tests with Vitest (combined with jest-dom):
```bash
npm run test:unit
```

### Playwright (e2e testing)

First install Playwright and browsers
```bash
npx playwright install
```

Then run test command
```bash
npm run test:e2e
```
