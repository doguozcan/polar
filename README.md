<p align="center">
  <img src="docs/polar-bear.svg" alt="Polar bear" width="256" height="160">
</p>

# Polar

Polar turns any question into a conversation. Ask it, invite people to weigh in, and watch the answers take shape, with clear results and a little celebration with every vote.

# Features

- Accounts to sign up and sign in, so only signed-in users can create polls and vote.
- Polls with up to 100 options that you can drag into any order.
- Single choice or multiple choice polls, with a limit on how many options can be picked.
- Results that are public, shown only after voting, or visible only to the poll owner.
- Closing date and time for a poll, or no end date at all.
- One vote per account on each poll.
- Results with vote counts, percentages and bars for every option.
- Close or delete the polls you own.
- List of all polls or only your polls, with the owner, number of votes and time left.
- Confetti when you vote, which you can turn off.
- Light and dark mode that you can switch at any time.

# Screenshots

## Home

![Home page](docs/screenshots/home.png)

## Create Poll

![Create poll page](docs/screenshots/create-poll.png)

## Poll

![Poll page with results](docs/screenshots/poll.png)

## Vote

![Voting on a poll with confetti](docs/screenshots/vote.png)

## Polls

![Polls page](docs/screenshots/polls.png)

## My Polls

![Polls page filtered to my polls](docs/screenshots/my-polls.png)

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

## Create the environment file

```bash
cp .env.example .env
```

## Generate the application key

```bash
node ace generate:key
```

## Run the database migrations

```bash
node ace migration:run
```

## Fill the database with sample data

```bash
node ace db:seed
```

This creates sample users, polls and votes. You can sign in as `johndoe@example.com` with the password `password`.

## Start the development server

```bash
npm run dev
```
