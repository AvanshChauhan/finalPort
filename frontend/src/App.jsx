import About from './components/About'
import Abt from './components/Abt'
import Connect from './components/Connect'
import Navbar from './components/Navbar'
import Project from './components/Project'
import SeasonalWeather from './components/SeasonalWeather'
import Stack from './components/Stack'
import { PresenceProvider } from './PresenceProvider'

const App = () => {
  return (
    <PresenceProvider>
      <SeasonalWeather/>
      <div className='relative z-10'>
        <Navbar/>
        <About/>
        <Abt/>
        <Stack/>
        <Project/>
        <Connect/>
      </div>
    </PresenceProvider>
    
  )
}

export default App
