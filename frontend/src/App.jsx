import About from './components/About'
import Abt from './components/Abt'
import Connect from './components/Connect'
import Navbar from './components/Navbar'
import Project from './components/Project'
import SeasonalWeather from './components/SeasonalWeather'
import Stack from './components/Stack'

const App = () => {
  return (
    <>
    <SeasonalWeather/>
    <div className='relative z-10'>
      <Navbar/>
      <About/>
      <Abt/>
      <Stack/>
      <Project/>
      <Connect/>
    </div>
    </>
    
  )
}

export default App