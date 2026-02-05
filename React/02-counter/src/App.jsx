import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter,setCounter]=useState(0)//here setCounter is a fucntion, which is responsible to set the value of counter
  //useState is a React Hook that allows function components to store, update, and preserve state between re-renders.
  //this is hookes used to show the effect of the changes we are doing in the ui

  // let counter = 15;

  const addValue = () =>{
    counter = counter + 1
    setCounter(counter);
    console.log("clicked", counter);
    // counter = counter+1;
    
  }
  const removeVal = ()=>{
    if(counter == 0){
      alert("can't go less then zero");
    }else{

      counter = counter -1;
      setCounter(prevCounter => prevCounter -1);
      
      console.log("clicked",counter);
    }

  }
  return (
    <>
      <h1>this is not my first</h1>
      <h2>Counter Value: {counter}</h2>
      <button
      onClick={addValue}>
        Add Value: {counter}</button>
      <br />
      <button
      onClick={removeVal}>Remove Value:{counter} </button>
    </>
  )
}

export default App


/*

✅ What you got RIGHT

You are correct that:

useState is a React Hook

Hooks allow function components to use React features

useState returns two things:

a state value (counter)

a function (setCounter)

setCounter is inbuilt, provided by React

Changing state causes UI updates

We use functions like addValue / removeVal to update state

Logic like if (counter === 0) is correct

A Hook is a special function provided by React that lets function components use React features like state, lifecycle, and context.

counter is a read-only snapshot of state provided by React for that render.


setCounter(prevCounter => prevCounter - 1)

This is called a functional state update

React says:

“I’ll give you the MOST RECENT state value.
You tell me what the next state should be.”

So:

prevCounter = latest value from React

NOT from your variable

NOT from closure

NOT from console

6️⃣ Functional update FIXES this
setCounter(prev => prev - 1);
setCounter(prev => prev - 1);


React does:

| Step | prev | result |
| ---- | ---- | ------ |
| 1    | 5    | 4      |
| 2    | 4    | 3      |

counter = counter - 1;           // ❌ wrong
setCounter(prevCounter => prevCounter - 1); // ✅ correct
What ACTUALLY happens
counter = counter - 1 → React ignores this

setCounter(...) → React updates state

So the removal happens only because of setCounter, not because of counter = counter - 1.


useState is a React Hook that allows function components to store and manage state. It returns a state value and a setter function. The state value is read-only and represents the current snapshot of state. To update state and trigger a re-render, we must use the setter function. When the new state depends on the previous state, we use a functional update like setState(prev => prev - 1) to ensure correctness because React batches state updates.


3️⃣ App.jsx – Component + State + UI

Now the real React logic starts.

3.1 What is App?
function App() {
  ...
}


App is a function component

React calls this function

Whatever JSX it returns → shown on screen

But React controls it, not you.

VERY IMPORTANT RULE 🚨

❌ You must NEVER update state like this

counter = counter + 1


✔️ Correct way

setCounter(counter + 1)


Why?

React doesn’t detect normal variable changes

React only re-renders when setCounter() is called

*/

// Interview level question

/*

✅ Why Code 1 behaves differently from Code 2
Code 1 (Wrong approach)
counter = counter - 1;
setCounter(counter);
setCounter(counter);
setCounter(counter);
setCounter(counter);

What happens inside React?

You are calling setCounter(counter) with the same value again and again.

React batches state updates in the same event loop.

If the next state value is same as previous, React skips the update (no re-render).

So you only get 1 decrement, not 5.

✅ Code 2 (Correct approach)
setCounter(prev => prev + 1);
setCounter(prev => prev + 1);
setCounter(prev => prev + 1);
setCounter(prev => prev + 1);

What happens inside React?

React queues 4 functional updates.

Each functional update gets the latest value in the queue, not the stale value.

So under the hood, React executes something like:

updateQueue = [
  (prev) => prev + 1,   // 1st
  (prev) => prev + 1,   // 2nd
  (prev) => prev + 1,   // 3rd
  (prev) => prev + 1    // 4th
]


React processes the queue:

initial: counter = X

1st update: X + 1
2nd update: (X + 1) + 1
3rd update: (X + 2) + 1
4th update: (X + 3) + 1


✔ Final result = X + 4

🧠 Behind the Scenes – How setState Works Internally

React groups multiple setState() calls into one batch to improve performance.

Think of it like a TODO list:
❌ Non-functional updates add values directly
setCounter(5)
setCounter(5)
setCounter(5)


→ React sees:
"All updates want 5, so render once with 5."

✔ Functional updates add operations to a queue
setCounter(prev => prev + 1)
setCounter(prev => prev + 1)


→ React sees:
"Aha! Not values… these are functions.
So each depends on the result of the previous."

🗂 React’s State Update Queue (Simplified)

Internally React maintains something like:

stateQueue = []


When you call:

setCounter(prev => prev + 1)


React stores:

stateQueue.push((prev) => prev + 1)


During render phase:

let newState = baseState

for (updateFn of stateQueue) {
    newState = updateFn(newState)
}

flushQueue()
render(newState)

🔥 FINAL SUMMARY (Interview-Ready)
Why Code 1 only updates once?

Because React batches updates.

All setCounter(counter) have the same value, so React ignores duplicates.

Why Code 2 updates 4 times?

Functional updates (prev => prev + 1) do not get batched into one.

React runs all updates sequentially, using the latest state each time.

Real reason:

👉 React treats state updater functions as independent operations and processes them in the order they were added to the update queue.
👉 Direct value updates get overwritten inside the batch and collapse into one update.


What is “mutated state”?

Mutating state means modifying the state variable directly instead of using the state setter function, which prevents React from correctly detecting changes and re-rendering the UI.

counter = counter + 1;
This is state mutation.

Why?

counter is a snapshot

You changed the snapshot, not React’s state

React has no idea anything changed

Why mutation is a BIG problem
1️⃣ React doesn’t detect the change
React only re-renders when:

js
Copy code
setCounter(...)
If you mutate:

js
Copy code
counter = 5;
React:

“Nothing happened 🤷‍♂️”

2️⃣ UI becomes unpredictable
You may see:

Console logs change

UI not changing

Random behavior

This is dangerous in real apps.

3️⃣ Breaks React’s comparison logic (VERY IMPORTANT)
React compares:

Old state reference

New state reference

Mutation keeps the same reference.

Example with objects:

js
Copy code
state.user.name = "Arya"; // ❌ mutation
React sees:

ini
Copy code
oldState === newState
So:
❌ No re-render

Proper way (IMMUTABLE update) ✅
js
Copy code
setCounter(prev => prev + 1);
Or with objects:

js
Copy code
setUser(prev => ({ ...prev, name: "Arya" }));
*/