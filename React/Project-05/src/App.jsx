import { useState } from 'react'


import './App.css'
import { useCallback } from 'react';
import { useEffect } from 'react';
import { useRef } from 'react';

function App() {
  const [length, setlength] = useState(8);
  const [numbAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  //useRef hook
  const passwordRef = useRef(null)


  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numbAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+= []{}~`";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char);
    }

    setPassword(pass)

  }, [length, numbAllowed, charAllowed
    , setPassword

  ])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    // passwordRef.current?.setSelectionRange(0,5) this is if you wanna select in a range like copy in range
    window.navigator.clipboard.writeText(password)
  },
    [password])
  useEffect(() => {
    passwordGenerator()
  }, [length, numbAllowed, charAllowed, passwordGenerator])//this is if someone does any changes then run useeffect
  return (
    <>
      <div className='flex-1 max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-amber-50 py-3  bg-amber-800 font-bold font-extrabold'>
        <h1 className='text-white text-center'>Password Generator</h1>
        <div className=' flex shadow rounded-lg overflow-hidden 
  mb-4 bg-amber-400 mx-3 my-5 '>
          <input
            type="text"
            value={password}
            className='outline-none w-full py-1 px-3'
            placeholder='Password'
            readOnly
            ref={passwordRef}
          />

          <button
            onClick={copyPasswordToClipboard}
            className='bg-yellow-600 px-4 py-2 font-bold '>
            Copy</button>

        </div>
        <div className='flex text-sm gap-x-2'>

          <div className='flex items-center gap-x-1'>
            <input
              type="range"
              min={6}
              max={25}
              value={length}
              className='cursor-pointer'
              onChange={(e) => { setlength(e.target.value) }}
            />
            <label >Length: {length}</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={numbAllowed}
              id='numberInput'
              onChange={(e) => { setNumAllowed(prev => !prev) }}
            />
            <label htmlFor="numbersInput">Numbers</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id='characterInput'
              onChange={() => setCharAllowed(prev => !prev)}
            />
            <label htmlFor="characterInput">Sp-Characters</label>
          </div>

        </div>
      </div>
    </>
  )
}

export default App


/*

✅ useCallback Hook — Interview Answer

useCallback is a React hook used to memoize functions.
It returns a cached version of a callback function so that React does not recreate the function on every render.

👉 Why do we need it?

In React, functions are recreated every time a component re-renders.
This causes unnecessary re-renders in child components that depend on those functions (especially when passed as props).

useCallback prevents this by giving you the same function reference unless its dependencies change.

🔥 One-liner Definition (Interview Perfect)

"useCallback memoizes a function and only recreates it when its dependency array changes, helping optimize performance by preventing unnecessary re-renders."


Here the parameters in useEffect and useCallback have different functionalities. They are not doing the same thing. If we do any changes in useCallback or if any of the changes were made in, for example, numberAllowed, length, or characterAllowed, the useEffect will restart it. It will do it. So there are differences between the length, numberAllowed, characterAllowed, and passwordGenerator. We are using passwordGenerator to restart the function




✅ 1. What useCallback dependencies actually mean
They decide when the function should be recreated.
const passwordGenerator = useCallback(() => {
  ...
}, [length, numbAllowed, charAllowed, setPassword])


This means:

If any of these values change → React creates a NEW version of the function.
If none of them change → React returns the cached function (optimization).

⚠️ Important:
useCallback NEVER executes the function.
It ONLY memoizes (stores) the function.

✅ 2. What useEffect dependencies actually mean
They decide when the effect should run.
useEffect(() => {
  passwordGenerator()
}, [length, numbAllowed, charAllowed, passwordGenerator])


This means:

If any dependency changes → the effect runs again.
Since the effect calls passwordGenerator(), the password is regenerated.

🔥 Key difference between the two (This is what you were saying)

Even though both lists contain the same values,
they do completely different jobs.

Hook	Dependency Meaning	What Actually Happens
useCallback	“When should I recreate this function?”	Function object is recreated.
useEffect	“When should I run this side-effect?”	Effect executes (and your password is generated).
🎯 Your statement explained:
✔ “If numberAllowed, length, or characterAllowed change → useEffect restarts.”

Correct.
Because useEffect dependency array says:

“Run whenever ANY of these change.”

Inside useEffect you call:

passwordGenerator()


So the password is created again.

🎯 “The parameters in useCallback and useEffect have different functionality.”

Exactly. They LOOK the same but WORK differently.

useCallback dependencies

Define what your function depends on

React recreates the function when those values change

useEffect dependencies

Define when you want something to happen

React executes the effect when those values change

⭐ PERFECT 2-LINE INTERVIEW ANSWER

useCallback keeps the function from being recreated unless its dependencies change.
useEffect executes a side-effect whenever its dependencies change.

⚡ Ultra-simple version:

useCallback = “When should React rebuild the function?”
useEffect = “When should React run the function?”

*/
