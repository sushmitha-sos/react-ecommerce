import React from 'react'

import './Home.css'
import ecommerce1 from "../Components/images/ecommerce1.jpg"
import ecommerce2 from "../Components/images/ecommerce2.jpg"
import ecommerce3 from "../Components/images/ecommerce3.jpg"
import ecommerce4 from "../Components/images/ecommerce4.jpg"
import ecommerce5 from "../Components/images/ecommerce5.jpg"



function Home() {
    return (
        <div className='main-div'>

            <img src={ecommerce5} className='ecommerce5' alt='Image cannot be displayed' ></img>
            <br />
            <img src={ecommerce2} className='ecommerce2' alt='Image cannot be displayed' ></img>
            <br />
            <img src={ecommerce1} className='ecommerce1' alt='Image cannot be displayed' ></img>
            <br />
            <img src={ecommerce4} className='ecommerce4' alt='Image cannot be displayed'></img>
            <br />
            <img src={ecommerce3} className='ecommerce3' alt='Image cannot be displayed' ></img>

        </div>
    )
}

export default Home
