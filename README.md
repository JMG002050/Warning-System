# Character Limit Warning System (150 Characters)

A simple and interactive character counter built with **HTML, CSS, and JavaScript**.  
The counter updates in real time as the user types, changes color based on character usage, and enforces a strict **150-character limit**.

## 🚀 Live Demo
https://jmg002050.github.io/Warning-System/

## ✨ Features
- Live character count while typing
- Color-coded warnings based on character usage
- Automatic character limit enforcement
- Clean and responsive UI
- Beginner-friendly JavaScript logic

## 🧠 How It Works
- The user types inside a `<textarea>`
- JavaScript listens for the `input` event
- Each keystroke:
  - Counts the characters
  - Updates the counter text
  - Changes the counter color based on thresholds
  - Prevents typing beyond 150 characters

### Color Logic
- **0–50 characters** → Normal
- **51–100 characters** → Warning
- **101–150 characters** → Limit reached

## 🛠️ Technologies Used
- HTML
- CSS
- JavaScript (DOM manipulation & event listeners)

## 📂 Project Structure
/
├── index.html
├── style.css
└── script.js


## 📌 Key JavaScript Concepts Practiced
- `document.getElementById()`
- Event listeners (`input`)
- String `.length`
- Conditional logic (`if / else if / else`)
- DOM text updates
- Class manipulation (`classList.add` / `classList.remove`)

## 🎯 Purpose
This project was built to practice:
- Connecting JavaScript to HTML
- Handling real-time user input
- Writing clean conditional logic
- Building small but practical UI features

## 📈 Future Improvements
- Add a remaining character counter
- Disable input instead of slicing text
- Add animations for warning transitions
- Make character limits configurable

## 🧑‍💻 Author
**Jorge Martinez**

---

