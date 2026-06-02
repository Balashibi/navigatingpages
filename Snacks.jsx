import React from 'react'
import snackfood from './snackfood'
import {useNavigate} from 'react-router-dom'
import '../App.css'
function Snacks() {
  const navigate=useNavigate();
  return (
    <div className='food-container'>
     { snackfood.map((food,index)=>(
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

export default Snacks