# Rock Paper Scissors 🎮

A simple and interactive **Rock Paper Scissors** game built using **HTML, CSS, and JavaScript**. The project mainly focuses on JavaScript game logic, DOM manipulation, score persistence using `localStorage`, and responsive web design.

## 🔗 Live Demo

**Live Website:** [t https://subha-nandi.github.io/Rock-Paper-Scissors-Game/](YOUR_LIVE_LINK)

---

## ✨ Features

* 🎮 Play Rock, Paper, and Scissor against the computer
* 🎲 Computer generates a random move
* 🏆 Automatically determines Win, Loss, or Draw
* 🖼️ Dynamically displays player and computer moves
* 💾 Score persists using browser `localStorage`
* 🔄 Reset Score functionality
* 🎨 Dynamic result styling
* 📱 Responsive design for different screen sizes

---

## 🟨 JavaScript

JavaScript handles the main game functionality and makes the webpage interactive.

### 🎲 Random Computer Move

The computer's move is selected randomly from an array:

```javascript
const moves = ['rock', 'paper', 'scissor'];

const computerMove =
    moves[Math.floor(Math.random() * moves.length)];
```

This allows the computer to make a different choice on every game.

### 🧠 Game Logic

The `playGame()` function compares the user's choice with the computer's randomly generated choice and determines whether the player **wins, loses, or draws**.

The corresponding score is then updated based on the result.

### 💾 Persistent Score with Local Storage

The game uses browser `localStorage` to save the score:

```javascript
localStorage.setItem('score', JSON.stringify(score));
```

The stored score is retrieved when the game loads, so refreshing the page does not reset the player's score.

### 🖥️ Dynamic DOM Updates

JavaScript dynamically updates the page without reloading it.

It:

* Displays the user's selected move
* Displays the computer's selected move
* Shows the corresponding move images
* Updates the game result
* Updates Wins, Ties, and Losses
* Applies different CSS classes for different results

For example:

```javascript
resultElement.classList.add(
    result === 'tie' ? 'draw' : result
);
```


This allows the CSS to provide different styles for **Win, Lose, and Draw** results.

### 🔄 Reset Score

The Reset Score button uses an event listener to reset Wins, Losses, and Ties back to zero.

It also updates `localStorage` and restores the initial game interface.

---

## 📱 Responsive Design

The project uses **CSS media queries** to provide a responsive experience across different screen sizes.

The layout is adjusted for:

* 📱 Small mobile screens
* 📱 Mobile and tablet screens
* 💻 Desktop screens
* 🖥️ Large desktop screens

On smaller screens, the project adjusts:

* Button sizes and spacing
* Font sizes
* Result layout
* Score layout
* Page spacing

For example:

```css
@media (max-width: 768px) {
    .result-container {
        grid-template-columns: 1fr;
    }
}
```

This changes the result section into a single-column layout on smaller screens.

---

## 🛠️ Technologies Used

* **HTML5** — Structure of the webpage
* **CSS3** — Styling and responsive design
* **JavaScript** — Game logic and interactivity
* **Local Storage** — Persistent score management

---

## 📂 Project Structure

```text
Rock-Paper-Scissor/
│
├── README.md
├── index.html
│
├── images/
│   ├── rock-emoji.png
│   ├── paper-emoji.png
│   └── scissor-emoji.png
│
├── scripts/
│   └── rock-paper-scissor.js
│
└── styles/
    ├── general.css
    ├── header.css
    ├── buttons.css
    ├── result.css
    ├── score.css
    ├── footer.css
    └── responsive.css
```

---

## 🚀 How to Run

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open `index.html` using a browser or Live Server.
4. Choose **Rock, Paper, or Scissor** to start playing.

No backend or database is required.

---

## 👨‍💻 Author

**Subha Nandi**

BCA Student interested in Software Development, Web Development, and Data Structures & Algorithms.

## ⚠️ Disclaimer

[svg](https://github.com/Subha-Nandi/Rock-Paper-Scissor/blob/main/README.md#disclaimer)

This project is created for educational and practice purposes. It is a simple frontend Rock Paper Scissors game developed to practice JavaScript, DOM manipulation, browser local storage, and responsive web design.
