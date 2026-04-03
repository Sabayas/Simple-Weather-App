import React, { use } from 'react'
import { useState } from 'react'

const App = () => {

  let [city, setCity] = useState('')
  let getData = (e) => {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m')
    .then((response) => response.json())
    .then((data) => console.log(data))
    e.preventDefault()
    setCity('')
  }
  
  return (
    <div>
      <h1>Weather App </h1>
      <p>Enter a city name to get the current weather information.</p>
      <form onSubmit={getData}>
        <input type='text' placeholder='Enter city name' value={city} onChange={(e) => setCity(e.target.value)}></input>
        <button type='submit'>Get Weather</button>
      </form>
      
    </div>
  )
}

export default App