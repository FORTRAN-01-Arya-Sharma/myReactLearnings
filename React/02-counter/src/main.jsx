import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

/*

2️⃣ main.jsx – React bootstrapping (React starts here)
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

What these imports mean

createRoot → creates a React root
This DOM element is now under React’s control.
From now on, I will decide what appears inside it

StrictMode → development helper (extra warnings)

App → your main component


What is happening step-by-step?

document.getElementById('root')

Finds this div from index.html

<div id="root"></div>


createRoot(...)

Tells React:

“This is where I will control the UI”

.render(<App />)

React calls the App component

React renders whatever App returns (JSX)



index.html
   ↓
main.jsx
   ↓
<App />

*/