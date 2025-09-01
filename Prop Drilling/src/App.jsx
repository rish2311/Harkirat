import { createContext, useContext, useState } from "react";
import "./App.css";

// Create the context
const BulbContext = createContext();

// Custom Provider
export function BulbProvider({ children }) {
  const [bulbOn, setBulbOn] = useState(true);

  return (
    <BulbContext.Provider value={{ bulbOn, setBulbOn }}>
      {children}
    </BulbContext.Provider>
  );
}

// BulbProvider is a wrapper component, whoever is uisng it just send him some children
function App() {
  return (
    <div>
      <BulbProvider>
        <Light />
      </BulbProvider>
    </div>
  )
}

function Light() {
  return (
    <div>
      <LightBulb />
      <LightSwitch />
    </div>
  )
}

function LightBulb() {
  const { bulbOn } = useContext(BulbContext);
  return <div>
    {bulbOn ? "Bulb On" : "Bulb off"}
  </div>
}

function LightSwitch() {
  // Consume the context below here
  const { bulbOn, setBulbOn } = useContext(BulbContext);
  return (
    <button onClick={() => setBulbOn(!bulbOn)}>
      {bulbOn ? "Bulb On" : "Bulb Off"}
    </button>
  );
}

// function LightSwitch() {
//   const {bulbOn, setBulbOn} = useContext(BulbContext);
// }

export default App;