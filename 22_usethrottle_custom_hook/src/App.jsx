import { useEffect, useState } from 'react';
import './App.css'
import useThrottle  from './hooks/use-throttle.js'

function App() {

  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const handleRezise = () => {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight
    });

    //Any expensive operation or an API call
  }

  const throttledHandleReszie = useThrottle(handleRezise, 10000);

  useEffect(() => {
    window.addEventListener("resize", throttledHandleReszie);

    return () => {
      window.removeEventListener("resize", throttledHandleReszie)
    };
  }, [])
  return (
    <>
      <div>
        Window Size : {windowSize.width} x {windowSize.height}
      </div>
    </>
  )
}

export default App
