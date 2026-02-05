
import Test from "./test"

function App() {
  const username = "hello sir kase ho"
  return (
    <>
    {/* this is called as a fragment in jsx you can only return one element so we use this <></> and inside this it consider everything as one tag */}
    <h1>so this is how you inject variables{username} </h1>
    {/* {username}  this is called as evaluated expression we put here the final outcome of  javascript */}
    <Test/>
    </>
  )
}

export default App


/*

4️⃣ Component Nesting
<Test/>


You can include other components like HTML tags.

This allows composition and reusability.

Interview line:

“Components can be nested inside each other to build complex UI from smaller reusable pieces.”

5️⃣ Exporting the Component
export default App


Makes the App component available for import in other files, usually main.jsx.

default means you can import it without curly braces.

Interview line:

“I export components so they can be reused in other parts of the app.”

6️⃣ Putting It All Together — Interview Summary

You can explain this component like this:

“This is a functional component named App. We import other components like Test for modularity. Inside the component, we can define variables and functions. We return JSX, which is like HTML inside JS. Since JSX can only return one root element, we use a Fragment <></> to wrap multiple elements. We inject variables using {} and nest other components like <Test/>. Finally, we export the component so it can be used elsewhere.”

*/

// In JSX, we can return only one parent element because JSX is just syntactic sugar for JavaScript function calls, and a React component must return a single root node.

// Under the hood, React components return elements that are converted into a single Virtual DOM tree.
// If multiple sibling elements were returned without a parent, React wouldn’t know how to wrap them into one tree structure.

// That’s why we wrap everything inside one parent — usually a <div> or a React fragment (<>...</>).


// JavaScript (JS) is a programming language used to add logic and functionality to web applications, while JSX (JavaScript XML) is a syntax extension for JavaScript used in React to write HTML-like code inside JavaScript files.

// “Vite is a modern frontend build tool that offers a fast development server and optimized production builds. It’s faster than older tools like Webpack because it uses native ES modules and only bundles files when needed.”