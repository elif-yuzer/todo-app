import React from 'react'
import iconLight from '../assets/images/icon-sun.svg'
import iconDark from '../assets/images/icon-moon.svg'


const Header = ({onColorChange,theme}) => {
    const handleClick=()=>{
       
        onColorChange()
        

    }
  return (
    <div>
        <header className='header'>
            <h1>TODO</h1>
          <button id='theme-toggle' aria-label='Temayı değiştir' onClick={handleClick}>
           {theme==='dark' ? <img src={iconDark} alt="Theme's icon" /> : <img src={iconLight} alt="Theme's icon" />}
            
          </button>
        </header>
    </div>
  )
}

export default Header