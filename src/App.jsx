import React from 'react'
import './App.css'
import TemperaturePage from './components/TemperaturePage'
import {ThemeProvider, useTheme} from './components/ThemeContext'

// In a Header component
function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header>
    <div className="header">
      <span>Current Mode: {theme}</span>
      </div>
      <div>
      <button onClick={toggleTheme}>Switch Theme</button>
      <div className="theme-indicator" style={{ backgroundColor: theme === "light" ? "#eee" : "#333" }}></div>
    </div>
    </header>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Header />
        <TemperaturePage />
      </div>
    </ThemeProvider>
  );
}




// function App() {
//   return (
//     <>
//         <div>
//             <h1>State Management</h1>
//             <RecentCounter />
//             <ThemeButton />
//         </div>
//     </>
//   )
// }

// export default App
