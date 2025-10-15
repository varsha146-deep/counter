import React, { useEffect, useState } from 'react'

function Counter() {
    const[count,setCount]=useState(0);
    useEffect(()=>{
        const timer = setInterval(()=>{
            setCount((val)=>val+1);
        },1000);
        return()=>clearInterval(timer);
    },[]);

  return (
    <div className='container-border text-center'style={{marginTop:'200px'}}>
      <p>Autocounting..</p>
        <h1 className='text-warning '>{count}</h1>
        
     
    </div>
  )
}

export default Counter
