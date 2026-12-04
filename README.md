# DuoPick

DuoPick is Plan outings, vote together, and track shared budgets.

Ever struggle to come up with weekend or trip ideas with your partner or friends, and also want to track how much of your monthly budget is going where? This shared app helps couples and friend groups plan together, remember past experiences, and manage shared spending in one place.

---

## Screenshots

<p align="center">
  <img src="./client/src/assets/duoPick_screenshot.png" />
  <img src="./client/src/assets/duoPick_screenshot2.png" />
</p>

## Getting started

1. Clone the repo

```
git clone https://github.com/victoryalhj/DuoPick.git
cd DuoPick
```

2. Install dependencies
```
npm install
cd client && npm install
cd ../server && npm install
```

3. Start the server and client
```
# Terminal 1 - Backend server
cd server
node index.js
```
```
# Terminal 2 - Frontend client
cd client
npm run dev
```


## Tech Stack

- **Frontend:** React
- **Backend:** Node.js, Koa
- **Database:** MongoDB, Mongoose

---

## Team

- **[@LazenbyPatrick](https://github.com/LazenbyPatrick)** 
  - Implemented `GroupSetup` flow and group code synchronization
  - Built `WalletTab` budget management, expense logging, and spending tracking 
- **[@victoryalhj](https://github.com/victoryalhj)**
  - Developed `PlanTab` idea creation, voting logic, and REST API endpoints
  - Built `ArchiveTab` chronological filtering, sorting, and MongoDB persistence