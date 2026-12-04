import './App.css'
import CurrencyConverter from './components/CurrencyConverter'

function App() {

  return (
    <>
      <div className='min-h-screen flex flex-col justify-center items-center bg-gray-200'>
        <div className='container'>
          <CurrencyConverter />
        </div>
      </div>
    </>
  )
}

export default App
