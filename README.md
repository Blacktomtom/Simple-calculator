# Calculator App

This project gives you a sleek, multi-themed calculator right in your browser. It's designed to provide a smooth user experience for everyday arithmetic, letting you easily switch between different visual styles to suit your preference.

## Usage

Using the calculator is straightforward:

1.  **Enter Numbers**: Click the number buttons (0-9) or the decimal point (`.`) to input your values. The display will show the current number.
2.  **Perform Operations**: Click an operator button (`+`, `-`, `x`, `/`) after entering the first number. The first number will be stored, and you can then enter the second number.
3.  **Get Result**: Click the `=` button to see the result of your calculation.
4.  **Clear/Delete**:
    *   The `DEL` button removes the last digit entered.
    *   The `RESET` button clears all input and operations, returning the calculator to its initial state.
5.  **Switch Themes**: In the top-right corner, you'll find a theme toggle. Click it to cycle through the available Dark, Light, and Purple themes.

## Features

Here's a breakdown of what this calculator can do:

### Core Arithmetic Operations

The app supports fundamental arithmetic operations: addition, subtraction, multiplication, and division. It intelligently handles number input, operator selection, and calculates the result, including handling division by zero gracefully.

```mermaid
flowchart TD
  A[Start Calculation] --> B{User Inputs Number};
  B -- Digits/Decimal --> C[Update Display Number];
  C --> D{User Presses Operator (+,-,x,/)};
  D -- Operator Pressed --> E[Store Current Number & Operation];
  E --> F[Clear Display for Next Number];
  F --> G{User Inputs Second Number};
  G -- Digits/Decimal --> H[Update Display Number];
  H --> I{User Presses "="};
  I -- "=" Pressed --> J{Stored Operation & Number?};
  J -- Yes --> K[Perform Calculation (e.g., prev + current)];
  J -- No --> L[No Operation, display current number];
  K --> M[Display Result];
  L --> M;
  M --> N[Calculation Complete];
  D -- DEL --> P[Delete Last Digit];
  D -- RESET --> Q[Clear All Calculator State];
```

### Dynamic Theme Switching

The calculator comes with three distinct visual themes: Dark, Light, and Purple. You can easily switch between them using the toggle button in the header, allowing for a personalized user experience.

```mermaid
sequenceDiagram
  actor User
  participant DarkPage as "Dark Theme Calculator"
  participant AppRouter as "React Router"
  participant LightPage as "Light Theme Calculator"
  participant PurplePage as "Purple Theme Calculator"

  User->>DarkPage: Clicks Theme Toggle
  DarkPage->>AppRouter: navigate("/light")
  AppRouter->>LightPage: Renders Light Theme
  LightPage->>User: Displays Light Theme UI

  User->>LightPage: Clicks Theme Toggle
  LightPage->>AppRouter: navigate("/purple")
  AppRouter->>PurplePage: Renders Purple Theme
  PurplePage->>User: Displays Purple Theme UI

  User->>PurplePage: Clicks Theme Toggle
  PurplePage->>AppRouter: navigate("/")
  AppRouter->>DarkPage: Renders Dark Theme
  DarkPage->>User: Displays Dark Theme UI
```

### Robust Input Management

It includes functionalities like deleting the last digit and completely resetting the calculator's state. This ensures precise control over input and easy error correction.

## System Architecture / Design

This project is a single-page application built with React, running entirely client-side within the user's web browser. It uses React Router for managing different theme views.

```mermaid
flowchart LR
  User["User"] --> WebBrowser["Web Browser"]
  subgraph Client-side Application
    WebBrowser --> ReactApp["React App (Vite)"]
    ReactApp -- Manages UI State & Routing --> AppRouter["App Component (React Router)"]
    AppRouter -- Renders / --> DarkTheme["Dark Theme Page"]
    AppRouter -- Renders /light --> LightTheme["Light Theme Page"]
    AppRouter -- Renders /purple --> PurpleTheme["Purple Theme Page"]
    LightTheme -- Switches Theme --> DarkTheme
    DarkTheme -- Switches Theme --> PurpleTheme
    PurpleTheme -- Switches Theme --> LightTheme
  end
```

## Technologies Used

| Technology    | Description                                   |
| :------------ | :-------------------------------------------- |
| **React**     | A JavaScript library for building user interfaces. |
| **JavaScript**| The programming language for web development. |
| **HTML5**     | Standard markup language for creating web pages. |
| **CSS3**      | Styling language for web pages.               |
| **Tailwind CSS**| A utility-first CSS framework.              |
| **Vite**      | A fast build tool for modern web projects.    |
| **ESLint**    | A static code analysis tool for identifying problematic patterns. |
| **React Router**| Declarative routing for React.                 |

## Contributing

We welcome contributions! If you'd like to improve this calculator, please follow these steps:

1.  **Fork the repository**.
2.  **Create a new branch** for your feature or bug fix: `git checkout -b feature/your-feature-name`.
3.  **Make your changes**.
4.  **Commit your changes** with a clear and concise message: `git commit -m "feat: Add new awesome feature"`.
5.  **Push to your branch**: `git push origin feature/your-feature-name`.
6.  **Open a Pull Request** explaining your changes.

Please ensure your code adheres to the existing styling and best practices.

## License

This project is licensed under the [MIT License](LICENSE).

## Author Info

-   **LinkedIn**: [Your LinkedIn](https://linkedin.com/in/yourusername)
-   **X (Twitter)**: [@yourhandle](https://x.com/yourhandle)

---

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)