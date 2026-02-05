import { StrictMode } from 'react'//this is the core  fundamental library
import { createRoot } from 'react-dom/client'//react dom is an implimentation of this on the web , like for mobile we use react native




import App from './App.jsx'
import { Children } from 'react'//“Children is a React utility to safely handle the props.children of a component, especially when a component can receive multiple children. It provides methods like map, count, only, and toArray for easier manipulation of children elements.

function MyApp() {
  return (
    <div>
      <h1>hi this is crazy</h1>
    </div>
  )
}
// const ReactElement = {
//   type: 'a',
//   props: {
//     href : 'https://google.com',
//     target: _blank
//   },
//   Children: 'click me to visit google' 
// } this will not work bec .render is defined by react developers and we don't know that type , href and all will be defined by them or not so it will not work



const AnotherElement = (
  <a href="https://google.com" target='_blank'>Click here to visit google</a>
)
/*

2️⃣ JSX and Babel
const AnotherElement = (
  <a href="https://google.com" target='_blank'>
    Click here to visit google
  </a>
)


<App /> (JSX)
   ↓
React creates Virtual DOM
   ↓
State / props change
   ↓
React diffs Virtual DOM
   ↓
ReactDOM updates Real DOM



JSX looks like HTML, but it’s actually syntactic sugar.

Babel converts this JSX into a React.createElement call under the hood:

*/
const AnotherElement2 = "chai aur arya";

const ReactElement = React.createElement(
  //BABLE INJECT THIS createElement
  'h1',
  { href: "https://google.com", target: '_blank' },
  'click me to visit google',
  AnotherElement2
)//this is how react allow us to expect the element


createRoot(document.getElementById('root')).render(
  <>
    <MyApp />,
    AnotherElement
    {/* MyAPP()  YOU can do this too bec at the end of the day MyApp is a function but its a convention of jsx to write it like this */}
    {/* AnotherElement this will work passing an object */}
    {ReactElement}

  </>

)


// 🧩 What is the DOM (Document Object Model)?

// The DOM is basically a tree-like structure that represents all the elements on a web page.

// For example, if your HTML is:

// <html>
//   <body>
//     <h1>Hello</h1>
//     <p>World</p>
//   </body>
// </html>


// Then the DOM looks like this:

// Document
//  └── html
//       └── body
//            ├── h1 → "Hello"
//            └── p → "World"


// The browser creates and maintains this DOM internally.
// When JavaScript modifies the page — like document.getElementById("demo").innerText = "Hi!" — it changes the DOM, and the browser re-renders that part of the page.


// ⚛️ Does React make its own DOM?

// ✅ Yes, but not the real one.
// React creates something called the Virtual DOM.

// So the statement “React makes its own DOM” is partly true — it makes a virtual copy of the real DOM.

// ⚙️ Why React uses Virtual DOM

// Because the real DOM is slow to update directly.
// Manipulating it too often causes reflows and repaints, which can make apps lag.

// React’s Virtual DOM makes this:

// 🏎️ Faster updates

// ⚡ Smoother rendering

// 📉 Less direct DOM manipulation

// “react-scripts is a package that comes with Create React App. It contains all the configurations and scripts needed to run, build, test, and deploy a React application. Basically, it hides complex setup tools like Webpack, Babel, and ESLint behind simple commands — for example, npm start, npm run build, and npm test. This allows developers to focus on writing React code without worrying about the build configuration.”

/*

1️⃣ Why we use React

“React allows us to write HTML-infused JavaScript (JSX) and build fast, interactive single-page applications.”

JSX → Combines JS logic and HTML markup in one place.

SPA (Single Page Application) → Only one index.html is served, and React dynamically updates the DOM as users interact with the app.

Interview line:

“React is used to build SPAs with reusable components and dynamic UI updates.”

2️⃣ React Project Setup

Usually we use Vite or Create React App (CRA) to bootstrap projects.

Vite is faster and modern; it uses ES modules and a development server for hot-reloading.

Your line refined:

“I use Vite to create React projects because it provides a fast dev environment and supports modern JS features.”

3️⃣ Node.js and npm

React requires Node.js to run locally.

We use npm (Node Package Manager) to install packages.

Behind the scenes:

npm install → installs all dependencies from package.json into node_modules.

node_modules → contains all installed packages (React, React DOM, Vite, etc.).

Interview line:

“Node.js provides the runtime for React, and npm manages all the dependencies for the project.”

4️⃣ package.json & package-lock.json

package.json → Describes project, dependencies, and scripts.
Example scripts:

"scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
}


package-lock.json → Locks exact versions of installed packages to avoid conflicts.

Interview line:

“package.json defines project dependencies and scripts, while package-lock.json ensures consistent package versions.”

5️⃣ Folder Structure

src/ → Main code folder

App.jsx → Main app component

main.jsx → Entry point where ReactDOM renders <App />

Components, pages, services, hooks are usually structured here

public/ → Static files

Accessible publicly

Can include favicon.ico, index.html, images

Other folders → Optional, like assets/, styles/

Interview line:

“Most of the app logic lives in the src folder, while static files are in public. Components and hooks are organized for scalability.”

6️⃣ Running the Project

Start dev server → npm run dev

Hot reloading → React updates the UI instantly without full page reload

Interview line:

“I run the dev server using npm run dev, and Vite provides hot module replacement to see changes instantly.”

7️⃣ Key Concepts in this setup

Single Page Application (SPA) → React manipulates the DOM dynamically.

Node + npm → Provide environment and dependency management.

Vite / CRA → Dev tooling for fast builds and hot reload.

Project structure → Keeps code maintainable, reusable, and scalable.

✅ Interviewer-ready summary (you can say this)

“I create React projects using Vite for a fast dev environment. Node.js provides the runtime and npm manages dependencies. Most code lives in the src folder, with reusable components and hooks, while static assets are in public. React renders a single index.html dynamically, and hot module replacement allows instant updates during development.”


*/