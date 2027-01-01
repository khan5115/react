import { useState } from 'react'
import Accordion from './components/Accordion';
import './App.css';

const accordionContent = [
  {
    title: "Accordion1",
    content: "This is first accordion content."
  },
  {
    title: "Accordion2",
    content: "This is second accordion content."
  },
  {
    title: "Accordion3",
    content: "This is third accordion content."
  },
  {
    title: "Accordion4",
    content: "This is fourth accordion content."
  },
  {
    title: "Accordion5",
    content: "This is fifth accordion content."
  },
]
function App() {
  
  return (
    <>
      <Accordion accordionContent={accordionContent} />
    </>
  )
}

export default App
