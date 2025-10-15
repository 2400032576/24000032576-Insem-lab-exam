import React from 'react'
import { useState } from 'react'
import './External.css';

const Counter = () => {
    const[count,setCount]=useState(0);
  return (
    <div>
      <form action="">
    <h1>{count}</h1>
    <input type="button" onClick={()=>setCount(count + 1)} value="Increment"/><nbsp></nbsp>
    <input type="button" onClick={()=>setCount(count-1)} value="Decrement"/><nbsp></nbsp>
    <input type="button" onClick={()=>setCount(0)} value="Reset"/><nbsp></nbsp>
    </form>

    </div>
  )
}

export default Counter