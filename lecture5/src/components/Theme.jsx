import React, { useContext } from 'react'
import { ThemeContext } from '../Context/ThemeContext'


const Theme = () => {

    const {theme, setTheme} = useContext(ThemeContext)

    const handelTheme = ()=>{
      if(theme === 'light'){
          setTheme("dark")
      }
      else{
        setTheme("light")
      }
    }



  return (
    <div>
        <div id='container' style={{backgroundColor:theme==="light"? "beige":"black"}}>
             {theme}
        </div>
         <button onClick={handelTheme}>
                Change Theme
          </button>
    </div>
  )
}

export default Theme