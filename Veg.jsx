import React from 'react'
import vegfood from './vegfood'
import {useNavigate} from 'react-router-dom'
import '../App.css'
function Veg() {
  const navigate=useNavigate();
  return (
    <div className='food-container'>
     { vegfood.map((food,index)=>(
        <article key={index}>
            <img src={food.url} height='100px'width='100px'/>
            <p>{food.name}</p>
            <p>{food.price}</p>
            <p>{food.rating}⭐⭐⭐⭐</p>
        </article>     ))
     }  
      <button onClick={()=>navigate('/')}>Home</button>
    </div>
  )
}

export default Veg
