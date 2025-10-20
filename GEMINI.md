# GEMINI.md

## Project Overview

This is a web application built with React, TypeScript, Vite, and Tailwind CSS. It appears to be a financial application that provides information about different types of loans, such as "Minilening" (mini loan), "Persoonlijke Lening" (personal loan), and "Doorlopend Krediet" (revolving credit).

The project is structured with a clear separation of concerns, using a `pages` directory for top-level components, a `components` directory for reusable UI elements, and `hooks` and `lib` directories for custom hooks and utility functions.

## Building and Running

To build and run this project locally, you will need to have Node.js and npm installed.

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Start the development server:**
    ```bash
    npm run dev
    ```
    This will start the development server on `http://localhost:8080`.

3.  **Build for production:**
    ```bash
    npm run build
    ```
    This will create a production-ready build in the `dist` directory.

4.  **Lint the code:**
    ```bash
    npm run lint
    ```
    This will run ESLint to check for any code quality issues.

## Development Conventions

*   **Styling:** The project uses Tailwind CSS for styling, with a `tailwind.config.ts` file for configuration. It also uses `shadcn-ui` as a component library.
*   **Routing:** Routing is handled by `react-router-dom`.
*   **Data Fetching:** The project uses `@tanstack/react-query` for data fetching.
*   **Forms:** Forms are built using `react-hook-form` and `zod` for validation.
*   **Code Quality:** The project uses ESLint for code quality, with a `.eslintrc.js` file for configuration.
*   **Path Aliases:** The project uses a path alias `@` which resolves to the `src` directory.
