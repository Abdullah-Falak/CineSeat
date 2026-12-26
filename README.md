# CineSeat - Cinema & Bus Ticket Booking System

A professional MERN stack application designed for Software Testing and Quality Assurance (STQA) lab.

## Project Features
- **Cinema Booking**: Interactive seat map, movie categories, and dynamic pricing.
- **Bus Booking**: Route selection, AC/Non-AC types, and age-based discounts.
- **Modern UI**: Dark Red and Gold theme, fully responsive.
- **STQA Focus**: Built-in test scenarios for EP, BVA, and Decision Tables.
- **Admin Panel**: Manage tickets, users, and view analytics.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express.js
- **Database**: Local JSON store at `server/data/db.json` (no Atlas login required)

Demo accounts after the server starts:

- Admin: `admin@cineseat.com` / `admin123`
- Member: `sara@cineseat.com` / `member123`
- Student: `ali@cineseat.com` / `student123`
- **Testing**: Jest, Vitest, Supertest, ESLint

## Getting Started

### Prerequisites
- Node.js (LTS version)
- MongoDB (Local or Atlas)

### Installation
1. Clone the repository or extract the ZIP.
2. Install dependencies:
   ```bash
   npm run install-all
   ```

### Running the App
- **Development (Both Client & Server)**:
  ```bash
  npm run dev
  ```
- **Backend Only**:
  ```bash
  npm run server
  ```
- **Frontend Only**:
  ```bash
  npm run client
  ```

### Testing & Quality Assurance
- **Run All Tests**:
  ```bash
  npm test
  ```
- **Run Linting**:
  ```bash
  npm run lint
  ```

## Business Rules
See [BUSINESS_RULES.md](./BUSINESS_RULES.md) for detailed logic.
