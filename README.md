# 🎮 Endless_Runner
Endless Runner is a full stack runner game put together using EJS(HTML), CSS, JS, Node.js, Express and MongoDB.

Play as Steve(A minecraft character), dogde obstacles(rocks), collect as many coins as possible while your score keeps increasing and compete in the leaderboard.

You can register/log in to save your progress.

# Features
- Endless/Infinite gameplay
- Score increases along with gameplay
- Difficulty(speed) increasing along with gameplay
- Periodic obstacles
- Collision ddetection
- Coin collection
- Pause/Unpause ("By clicking p")
- Game over/start screen
- Persistent high Score
- User registration and login
- Leaderboard based on score
- Password hashing with bcrypt
- Session-based authentication
- Player data stored in MongoDB
- Deployed online
# How to Play

### Controls

| Key | Action |
|---|---|
| `Enter`| start|
| `Space`| Jump|
| `P`| Pause / Resume|
| `r`| Restart|

# Objective
Survive as long as u can.

The longer you run:
- The more your score increases
- Your speed increases and obstacles become harder to avoid
- You can collect a lot more coins
- And you best score is saved to your account and you can compete with your friends in the leaderboard

If you hit an obstacle the run is over.

# 📸 Screenshots
### Start Screen
![Start Screen](./screenshots/menu.png)

### Gameplay
![Gameplay](./screenshots/gameplay.png)

### Game Over
![Game Over](./screenshots/gameover.png)

# Game Mechanism
The main game runs inside the html canvas element and uses js for game logic(movement,drawing,etc) and uses gameloop(function) to generate frames(at 60fps).

### Game flow:
```text
Start Game
   ↓
Game Loop
   ↓
Move Player + Obstacles
   ↓
Collision Detection
   ↓
Score / Coins
   ↓
Game Over
   ↓
Save Score

The backend handles authentication and persistent player data.

Frontend
   ↓
Express API
   ↓
Authentication
   ↓
MongoDB
```
# Auth Process
Players are able to register an account and log in before playing the game .

Passwords are hashed using bcrypt(a secure password hashing function) instead of being stoed directly in the database and sessions are used to keep track of authenticated users.
### Auth flow:
```text
Register
   ↓
Password → bcrypt hash
   ↓
MongoDB
Login
   ↓
Find User
   ↓
Compare Password
   ↓
Create Session
   ↓
Access Game
```
# Tech Stack
### Frontend
- HTML5
- CSS3
- JavaScript
- HTML Canvas
### Backend
- Node.js
- Express.js
### Database
- MongoDB
- Mongoose
### Authentication
- Express Session
- bcrypt
### Deployment
- Render
- MongoDB Atlas

# Project structure
```text
endless-ninja-runner/
│
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── views/
│   ├── login.ejs
│   ├── register.ejs
│   └── game.ejs
│
├── models/
│   └── User.js
│
├── node_modules/
│   └── ...(essential modules listed in package.json)
│
├── routes/
|   ├── game.js
│   └── auth.js
│
├── server.js
├── package.json
├── package-lock.json
├── .env(ignored in repo)
├── .gitignore
└── README.md
```
# What I Might Add in Future
- sound effects and background music
- Different skins and powerups in exchange of currency
- Proper lobby and UI
- level and more advanced obstacles
- Various running ground (like mario)
- Moving mobs
- Better background using moving cloud, trees, mountains,etc.
# Author
- Pratik(rookie dev)
<i>Note i solely made this project in order to learn backend i know the game isnt that good</i>
