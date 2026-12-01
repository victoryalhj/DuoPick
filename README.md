# DuoPick - Plan outings, vote together, and track shared budgets.

Ever struggle to come up with weekend or trip ideas with your partner or friends, and also want to track how much of your monthly budget is going where? This shared app helps couples and friend groups plan together, remember past experiences, and manage shared spending in one place.

---

## Project Preview

<!-- <p align="center">
  <img src="./client/src/assets/feature_image.jpg" width="48%" alt="Main Page" />
  <img src="./client/src/assets/feature_image2.jpg" width="48%" alt="Plan Page" />
  <img src="./client/src/assets/feature_image3.jpg" width="48%" alt="Plan Page" />
</p> -->

---

## Tech Stack
- **Frontend:** React
- **Backend:** Node.js, Koa
- **Database:** MongoDB, Mongoose

## Key Features
Ever struggle to come up with weekend or trip ideas with your partner or friends, and also want to track how much of your monthly budget is going where? **DuoPick** helps couples and friend groups plan together, remember past experiences, and manage shared spending in one place.

The app is organized into three tabs:

- **Plan:** Save ideas as they pop up for weekends or trips and vote together. Once everyone confirms and you wrap up an activity, mark it complete to move it to Archive with a rating and review.
- **Archive:** Browse a chronological timeline of past activities and summaries so you can easily look back and get inspiration for future plans.
- **Wallet:** Set a monthly budget, keep a shopping list, pull in expenses from completed plans, and log purchases to track who spent what.

## Team

- **[@LazenbyPatrick](https://github.com/LazenbyPatrick)** 
  - Implemented `GroupSetup` flow and group code synchronization
  - Built `WalletTab` budget management, expense logging, and spending tracking 
- **[@victoryalhj](https://github.com/victoryalhj)**
  - Developed `PlanTab` idea creation, voting logic, and REST API endpoints
  - Built `ArchiveTab` chronological filtering, sorting, and MongoDB persistence
