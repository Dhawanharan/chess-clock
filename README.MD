# ♟️ React Native Chess Clock

A modern, touch-friendly chess clock application built with **React Native** and **TypeScript**. It features a settings screen to select time controls and a full-screen timer interface for two players.

## ✨ Features

  * **Time Control Selection:** A dedicated settings screen allows users to choose game times from 1 minute up to 30 minutes.
  * **Full-Screen Tappable Clocks:** The entire top or bottom half of the screen acts as a tap area to switch turns.
  * **Active Player Indicator:** The currently active clock is highlighted with a distinct gold border.
  * **Pause/Start Control:** A central button to pause and resume the game.
  * **Reset & Settings Access:** Buttons to instantly reset the clock or return to the time settings.
  * **TypeScript & Hooks:** Built using functional components, modern React Hooks (`useState`, `useEffect`, `useRef`), and type safety with TypeScript.

## 🚀 Getting Started

### Prerequisites

This project is a standard React Native application. You will need the following installed:

  * **Node.js** and **npm** (or yarn)
  * **React Native CLI** or **Expo CLI**
  * **Mobile Emulator/Simulator** or a physical device for testing.

### Running the Application (Expo Example)

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/Dhawanharan/chess-clock]
    cd your-project-directory
    ```
2.  **Install Dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```
3.  **Run the App:**
    ```bash
    npx expo start
    ```
    Follow the instructions in the terminal to open the application on an iOS simulator, Android emulator, or your own device using the Expo Go app.

## 🎮 How to Use

1.  **Select Time Control:** On the initial **Choose Time Control** screen, tap one of the buttons (e.g., "5 min").
2.  **Start Game:** The clock will display the chosen time, and the game will be paused. Tap the **▶️ Start** button or the **White Player's Clock** to begin the timer for White.
3.  **Switch Turns:** After a move is made, the player taps their own clock. This stops their timer and starts the opponent's timer.
4.  **Pause:** Tap the **⏸️ Pause** button to stop the game at any time.
5.  **Time Out:** If a player's time reaches `00:00`, the timer stops, and the game is over.
6.  **Reset:** Tap the **🔄 Reset** button to return both clocks to the initial time control.

## ⚙️ Code Overview / Architecture

The application structure clearly separates the concerns of time selection and timer execution.

| Component / Function | Description |
| :--- | :--- |
| **`SettingsScreen`** | A stateless component responsible for displaying time options and calling `handleStartGame` with the chosen duration. |
| **`ChessClock` (Default Export)** | The main component holding all game state (`whiteTime`, `blackTime`, `currentPlayer`). |
| **`handleStartGame`** | Sets the `initialTimeInSeconds` and initializes both players' clocks to the selected time, then hides the settings screen. |
| **`handleMove(player)`** | The core logic for turn switching. Stops the tapped player's clock and starts the opponent's. |
| **`useEffect` (Timer Hook)** | Handles the `setInterval` logic. It runs every 1 second, decrementing the time of the `currentPlayer` until it reaches 0. |
| **`formatTime` (Helper)** | Converts total seconds into the `MM:SS` string format for display. |

## 📝 Future Improvements

  * Implement **Time Increment/Delay** (e.g., Fischer, Bronstein time controls).
  * Add **Sound/Vibration** when a player taps their clock or runs out of time.
  * Implement a **Settings Persistence** feature using `AsyncStorage`.
  * Allow players to **Swap Clock Positions** (e.g., if playing on a rotated phone).
