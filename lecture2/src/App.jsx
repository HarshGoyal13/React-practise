
import React from "react";

import Card from "./Components/Card";

function App() {



 
  return (
    
    <div >

    <h1 className="text-white text-5xl text-center shadow-2xl mt-6 
font-family: var(--font-mono) ">Tailwind & Props</h1>

  <Card image='https://res.cloudinary.com/ddcg0rzlo/image/upload/v1652470298/9StaF0UBJfih_df0248.gif' price={0.02} tag={345} />
  

    </div>
  );
}

  
  


export default App
