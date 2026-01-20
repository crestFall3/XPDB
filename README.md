# XPDB - Game Database

A modern web application for discovering, searching, and exploring video games. Built with React and Vite for a fast, responsive user experience.

## Features

- **Game Discovery**: Browse and explore a comprehensive game database
- **Search Functionality**: Find games by title and other criteria
- **Game Details**: View detailed information about individual games
- **Trending Games**: Discover what's trending in the gaming community
- **Recent Releases**: Stay updated with the latest game releases
- **Pagination**: Navigate through large lists of games efficiently
- **Responsive Design**: Optimized for desktop and mobile devices

## Tech Stack

- **Frontend Framework**: React
- **Build Tool**: Vite
- **Styling**: CSS
- **Linting**: ESLint

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd XPDB
```

1. Install dependencies:

```bash
npm install
```

1. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Footer.jsx
│   ├── GameCard.jsx
│   ├── Navbar.jsx
│   └── Pagination.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── GameDetails.jsx
│   ├── Releases.jsx
│   ├── SearchResults.jsx
│   └── Trending.jsx
├── styles/             # CSS stylesheets
├── App.jsx
├── main.jsx
└── index.css
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Development

To contribute to this project:

1. Create a new branch for your feature
2. Make your changes
3. Ensure code passes linting
4. Submit a pull request

## License

This project is open source and available under the MIT License.
