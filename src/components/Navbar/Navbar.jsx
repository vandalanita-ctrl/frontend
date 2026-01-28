import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <div>
          <div className='main'>
            <div className='logo'>
            <img src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png" alt="" className='container'/>
            </div>
        
                <ol  className='list'>
                    <li>Home</li>
                    <li>About</li>
                    <li>Menu</li>
                    <li>location</li>
                    <li><button className='b1'>Login</button></li>
                    <li><button  className='b1'>Sign in</button></li>
                </ol>
           </div>
          
    </div>
  );
};

export default Navbar