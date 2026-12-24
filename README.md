# Polar

A plain polling application built with the [IVAN stack](https://github.com/doguozcan/ivan). Users can create polls, vote on them, and see what everyone thinks.

# Screenshots

## Home

![Home page](docs/screenshots/home.png)

## Sign Up

Create an account to browse polls, create your own, and vote.

![Sign up page](docs/screenshots/sign-up.png)

## Create Poll

Ask a question, add an optional description, and add between 2 to 10 options.

![Create poll page](docs/screenshots/create-poll.png)

## Polls

![Polls page](docs/screenshots/polls.png)

## No Polls

![Polls page without any polls](docs/screenshots/no-polls.png)

## Vote

Pick an option and cast your vote.

![Poll page before voting](docs/screenshots/vote.png)

## Results

![Poll page after voting](docs/screenshots/results.png)

# Installation

## Clone the repository

```bash
git clone https://github.com/doguozcan/polar.git
```

## Navigate to the project directory

```bash
cd polar
```

## Install the dependencies

```bash
npm install
```

## Set up the environment variables

```bash
cp .env.example .env
```

```bash
node ace generate:key
```

## Run the migrations

```bash
node ace migration:run
```

## Execute seeders

```bash
node ace db:seed
```

## Start the development server

```bash
npm run dev
```

Sign in with the test user `johndoe@example.com` and the password `password`, or sign up to create a brand new account.
