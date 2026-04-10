# React Context Example

## Overview
An educational React application for learning and practicing the React Context API. It demonstrates a contacts list app that starts with "prop drilling" and provides a roadmap for refactoring to use React Context.

## Tech Stack
- **Framework**: React 19 (Create React App)
- **Language**: JavaScript (ES6+), JSX
- **Styling**: CSS
- **Build Tool**: react-scripts (Webpack)
- **Package Manager**: npm

## Project Structure
```
src/
├── ContactsApp.jsx         # Root component with contact data and theme state
├── index.jsx               # React entry point
├── App.css                 # Global styles
├── components/
│   ├── ContactItem.jsx     # Individual contact display
│   ├── ContactsList.jsx    # Maps contact arrays
│   └── ContactsSection.jsx # Groups contacts into sections
└── context/
    └── ThemeContext.js     # Placeholder for React Context implementation
```

## Running the App
- **Development**: `npm start` — runs on port 5000
- **Build**: `npm run build` — creates production build in `build/` folder

## Environment Variables
- `PORT=5000` — dev server port
- `HOST=0.0.0.0` — allows access via Replit proxy
- `DANGEROUSLY_DISABLE_HOST_CHECK=true` — bypasses host verification for Replit iframe proxy

## Deployment
- Type: Static site
- Build command: `npm run build`
- Public directory: `build`
