import About from './components/About'
import Abt from './components/Abt'
import Navbar from './components/Navbar'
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
    </div>
    </>
    
  )
}

export default App