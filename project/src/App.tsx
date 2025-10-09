import './App.css'
import { SolarSystemScene } from './features/SolarSystemScene'
import { SimulationControls } from './components/SimulationControls'
import { ControlsHelp } from './components/ControlsHelp'

function App() {
  return (
    <div className="app">
      <SolarSystemScene />
      <SimulationControls />
      <ControlsHelp />
    </div>
  )
}

export default App
