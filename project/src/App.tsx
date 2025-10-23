import './App.css'
import { SolarSystemScene } from './features/SolarSystemScene'
import { SimulationControls } from './components/SimulationControls'
import { ControlsHelp } from './components/ControlsHelp'
import { InfoPanel } from './components/InfoPanel'

function App() {
  return (
    <div className="app">
      <SolarSystemScene />
      <SimulationControls />
      <ControlsHelp />
      <InfoPanel />
    </div>
  )
}

export default App
