import './App.css'
import Accordion from './components/Accordion'

function App() {

  const items = [
    {
      title: "What is React?",
      content: "React is a JavaScript library used to build interactive user interfaces. It allows developers to create reusable UI components."
    },
    {
      title: "What are React Hooks?",
      content: "React Hooks are functions that allow functional components to use state and other React features such as lifecycle management and context."
    },
    {
      title: "What is useState?",
      content: "useState is a React Hook that allows you to add and manage state inside functional components."
    },
    {
      title: "What is useEffect?",
      content: "useEffect is a React Hook used to handle side effects such as API calls, subscriptions, timers, and event listeners."
    },
    {
      title: "What is React Router?",
      content: "React Router is a library used to handle navigation and routing in React applications without requiring a full page reload."
    }
  ];

  return (
    <>
      <div>
        <Accordion items= {items} />
      </div>
    </>
  )
}

export default App
