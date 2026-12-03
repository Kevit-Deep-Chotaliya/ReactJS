import { useState } from 'react';

function App() {

  const [visible, setVisible] = useState(false)

  const toggleVisibility = () => {
    setVisible(!visible);
  }

  return (
    <>
      <h2>Toggle Visibility</h2>
      <button onClick={toggleVisibility}>
        {visible ? "Hide" : "show"}
      </button>

      {visible && <p>Hello, How are you.???</p>}
    </>

  )
}
export default App
