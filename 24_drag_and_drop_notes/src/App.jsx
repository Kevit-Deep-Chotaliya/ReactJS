import { useState } from 'react';
import './App.css'
import Notes from './components/Notes';

function App() {

  const [notes, setNotes] = useState([
    {
      id: 1,
      text: "Learn React Hooks and understand their practical use cases."
    },
    {
      id: 2,
      text: "Practice Node.js and Express REST API development."
    },
    {
      id: 3,
      text: "Explore Redux Toolkit for global state management."
    },
    {
      id: 4,
      text: "Learn Docker and Docker Compose fundamentals."
    },
    {
      id: 5,
      text: "Build a full-stack application using React and Node.js."
    },
  ]);

  return (
    <>
      <div>
        <Notes notes={notes} setNotes={setNotes} />
      </div>
    </>
  )
}

export default App
