import React, { useEffect } from 'react'
import { useState } from 'react'
import Effects from './Effects'

const App = () => {
  const [meme, setmeme] = useState({
    topText: "One does not simply",
    bottomText: "Walk into Mordor",
    url: "http://i.imgflip.com/1bij.jpg"
  })
  const [allMemes, setAllMemes] = useState([])
 function handleChange(event) {
   
    const {value, name} = event.currentTarget
    setmeme(prevMeme => ({
      ...prevMeme,
      [name]: value
     
    }))}
    useEffect(() => {
      console.log('effect ran')
      fetch("https://api.imgflip.com/get_memes")
        .then(res => res.json())
        .then(data => setAllMemes(data.data.memes))
    }, [])
    function getMemeImage() {
      const randomNumber = Math.floor(Math.random() * allMemes.length)
      const url = allMemes[randomNumber].url
      setmeme(prevMeme => ({
        ...prevMeme,
        url: url
      }))
    }
   
  return (
    <div><main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChange}
                        value={meme.topText}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange={handleChange}
                        value={meme.bottomText}
                    />
                </label>
                <button onClick={getMemeImage}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.url} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>

        </div>
  )
}

export default App