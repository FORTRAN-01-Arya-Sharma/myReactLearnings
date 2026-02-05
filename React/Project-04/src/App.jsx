import { useState } from 'react'


import './App.css'

function App() {
  const [color,setColor] = useState("olive");

  return (
    <>
    <div className='w-full h-screen duration-200'
    style={{backgroundColor: color}}
    
    >

    <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
      <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
        <button
        onClick={()=>setColor("red")}//onclick expects a funation at the end like we can put the reference here but we wount be able to pass the parametes in the reference there;
        className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
        style={{backgroundColor: "red"}}
        >Red
        </button>

        <button
        onClick={()=>setColor("Violet")}
        className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
        style={{backgroundColor: "Violet"}}
        >Violet
        </button>

        <button
        onClick={()=>setColor("Grey")}
        className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
        style={{backgroundColor: "Grey"}}
        >Grey
        </button>
        
        <button
        onClick={()=>setColor("DarkBlue")}
        className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
        style={{backgroundColor: "DarkBlue"}}
        >DarkBlue
        </button>

        <button
        onClick={()=>setColor("Green")}
        className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
        style={{backgroundColor: "Green"}}
        >Green
        </button>

      </div>
    </div>
    </div>
    </>
  )
}

export default App

/*

⭐ Interview-Ready Explanation

When I change the background color using setColor, React updates the inline style immediately.
However, because I added the Tailwind class duration-200 without specifying which CSS properties should transition, the browser applies a generic transition on all animatable properties.

For background colors, the default browser transition behavior works like this:

It first tries to compute an interpolation starting from the element’s initial style, which in this case is the original olive color set by React state on the first render.

When a new color is applied, the browser tries to animate from the last committed color to the new one.

Since no transition-property is defined (like transition-colors), the browser partially resets the background style during the animation.

This causes a brief flash where the background appears to go back to the initial olive color during interpolation.

After the 200ms transition finishes, it ends at the newly selected color.

So the “going back to olive” effect is not React resetting the state, it’s simply the browser’s default color interpolation kicking in because I used duration-200 without specifying a transition property. Tailwind's transition-colors prevents this by telling the browser to smoothly animate only the background color instead of resetting or recalculating other styles.


*/