## Project setup

```bash
# Configure .env
$ npm install
$ npm run docker:build
$ npm run db:dev
```

## Running project locally
```bash
# Run both server and db in docker
$ npm run docker:build
$ npm run docker:dev
```

## Running db when with changes
```bash
$ npm run migrate dev --name ""
$ npm run db:dev
$ npm run db:prod
```

## Running project in prod
```bash
# Run and connect to supabase
# Reset the database
$ npm run prisma:reset:prod

# Push the database 
$ npm run prisma:push:prod

# Apply the seed
$ npm run prisma:seed:prod
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Docker
```bash
# Start containers
$ docker compose up --build

# Rebuild
$ docker compose down
$ docker compose up --build

# Shutdown
$ docker compose down

# Reset Database
$ docker compose down -v

# Start 
$ docker compose up

# Query
$ docker compose exec api sh
```

## Deployment

### Email (Send Grid)
1. Setup a free account in twilio send grid.
2. Go and create a sender account and verify them. [Sender Account](https://app.sendgrid.com/settings/sender_auth/senders)
3. Now, create an api key and save it under `SENDGRID_API_KEY`, `SENDGRID_API_KEY_ID`, `SENDGRID_FROM_EMAIL`. [API Keys](https://app.sendgrid.com/settings/api_keys)

### Creating Google Authentication
1. Go to google console [Google Console](https://console.cloud.google.com/)
2. Create a project if you haven't. [New Project](https://console.cloud.google.com/projectcreate?previousPage=%2Fwelcome%3F_gl%3D1*1amjhlo*_up*MQ..%26gclid%3DCj0KCQiA-NHLBhDSARIsAIhe9X3YoMVBVKXgjV5z600GxnbSXeMKkSGgfFJrpWg5bdSA9KYsiDuc0WgaAq6WEALw_wcB%26gclsrc%3Daw.ds%26project%3Dinfra-bedrock-384800&organizationId=0)
3. Go to `APIs & Services` [API & Services](https://console.cloud.google.com/apis/dashboard)
4. Go to Credentials and setup an `OAuth client ID` [Credentials](https://console.cloud.google.com/apis/credentials). 
```bash
# Application type
Web application

# Authorized JavaScript origins
http://localhost:3000
http://localhost:8080

# Authorized redirect URIs
http://localhost:3000/auth/callback
https://developers.google.com/oauthplayground
```
5. Configure consent screen and project configurations. Add `External` and add all the test email users that can access the app.
6. Save the `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`

### Testing in Google Authentication
1. Go to [OAuth Playground](https://developers.google.com/oauthplayground)
2. Configure to YOUR client id, click on the Settings Icon and select `Use your own OAuth credentials`
3. Select `Google OAuth2 API v2` and check all the details
4. Proceed to Step2 and click on `Exchange authorization code for tokens`

### On Render

1. Create a Supabase Database
2. Click 'connect' and get the DATABASE_URL and DIRECT_URL
3. Configure the environment variables as needed in the .env.example
4. Select Docker and Leave Build Command and Start Command empty

```bash
CONTEXT_PATH="/api/v1"
DATABASE_URL=postgresql://postgres:<PASSWORD>@aws-1-<region>.pooler.supabase.com:6543/postgres?pgbouncer=true
DIRECT_URL=postgresql://postgres.<PASSWORD>:@aws-1-<region>pooler.supabase.com:5432/postgres
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
JWT_SECRET=your_jwt_secret
NODE_ENV=production
```

5. (optional) for first time prisma setup
 - open Render Shell
 - run `npx prisma generate` and `npx prisma db push`
