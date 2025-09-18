import React from 'react'
import { useState } from 'react'



function App() {

  const [colour, setColour]  = useState('olive');

  return (
    <>

    <div className="w-full h-screen duration-200"
    style={{backgroundColor : colour}}>


      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-2xl bg-white px-3 py-2 rounded-3xl">

          <button onClick={()=> setColour("red")} className='outline-none px-4 py-1 rounded-full text-white shadow-2xl' style={{backgroundColor:"red"}}>
            Red
          </button>
          <button onClick={()=> setColour("orange")} className='outline-none px-4 py-1 rounded-full text-white shadow-2xl' style={{backgroundColor:"orange"}}>
            Orange
          </button>
          <button onClick={()=> setColour("green")} className='outline-none px-4 py-1 rounded-full text-white shadow-2xl' style={{backgroundColor:"green"}}>
            Green
          </button>
          <button onClick={()=> setColour("purple")} className='outline-none px-4 py-1 rounded-full text-white shadow-2xl' style={{backgroundColor:"Purple"}}>
            Purple
          </button>
          <button onClick={()=> setColour("grey")} className='outline-none px-4 py-1 rounded-full text-white shadow-2xl' style={{backgroundColor:"grey"}}>
            Grey
          </button>


        </div>
      </div>



    </div>

    </>
  )
}

export default App
