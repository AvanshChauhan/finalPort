import About from './components/About'
import Navbar from './components/Navbar'
import SeasonalWeather from './components/SeasonalWeather'

const App = () => {
  return (
    <>
    <SeasonalWeather/>
    <div className='relative z-10'>
      <Navbar/>
      <About/>
    </div>
    </>
    
  )
}

export default App