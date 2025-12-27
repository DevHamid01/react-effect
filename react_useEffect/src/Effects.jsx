import React from 'react'
import { useState, useEffect } from 'react' 
const Effects = () => {
    const [count, setCount] = useState(1)
    const [character, setCharacter] = useState({})
    useEffect(() => {
          fetch("http://i.imgflip.com/1")
            .then(res => res.json())    
            .then(data => setCharacter(data))
            console.log('effect ran')
        }, [])

  return (
    <div>
        
         <div>
            <h2>The count is {count}</h2>
            <button onClick={() => setCount(prevCount => prevCount + 1)}>Add</button>
            <pre>{JSON.stringify(setCharacter, null, 2)}</pre>
        </div>
        
    </div>
  )
}

export default Effects