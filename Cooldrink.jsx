import React from 'react'
import softdrink from './softdrink'
import {useNavigate} from 'react-router-dom'
import '../App.css'
function Cooldrink() {
const navigate=useNavigate();
  return (
    <div className='food-container'>
     { softdrink.map((food,index)=>(
        <article key={index}>
            <img src={food.url} height='100px' width='100px'/>
            <p>{food.name}</p>
            <p>{food.price}</p>
            <p>{food.rating}⭐⭐⭐⭐</p>
        </article>     ))
     }  
     <button onClick={()=>navigate('/')}>Home</button>
    </div>
  )
}

export default Cooldrink