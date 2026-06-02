import React from 'react'
import {useNavigate} from 'react-router-dom'
import '../App.css'

function Welcome() {
    const navigate=useNavigate();
  return (
    <div className='container'>
      <h2 style={{color:'black'}}><b>Welcome to the Food World</b></h2>
      <button onClick={()=>navigate('/Veg')}>Veg Foods</button>
      <button onClick={()=>navigate('/Nonveg')}>NonVeg Foods</button>
      <button onClick={()=>navigate('/Snacks')} >Snack items</button>
      <button onClick={()=>navigate('/Cooldrink')} >Cool Drinks</button><br></br>
  <center><img classNam='main-image' src='https://images.pexels.com/photos/14048840/pexels-photo-14048840.jpeg' height='300px' width='300px'/></center> 
    </div>
  )
}

export default Welcome
