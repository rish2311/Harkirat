import { useState } from 'react'

function App() {
  return <div>
    <LightBulb bulbOn />
  </div>
}

function LightBulb() {
  const [bulbOn, setBulbOn] = useState(true);

  return <div>
    {/* Isme 1 prop pass ho rha h  */}
    <BulbState bulbOn={bulbOn} />

    {/* Isme 2 Prop Pass Ho rha hai  */}
    <ToggleBulbState
      bulbOn={bulbOn}
      setBulbOn={setBulbOn} />
  </div>
}

// Yahan Ek Prop aa gya upar wala
function BulbState({ bulbOn }) {
  return <div>
    {bulbOn ? "Bulb On" : "Bulb Off"}
  </div>
}

// Isme 2 Prop use ho rha hai Upar wala
function ToggleBulbState({ bulbOn, setBulbOn }) {
  function toggle() {
    // setBulbOn(currentState => !currentState)
    setBulbOn(!bulbOn)
  }

  return <div>
    <button onClick={toggle}>Toggle the Bulb</button>
  </div>
}

export default App
