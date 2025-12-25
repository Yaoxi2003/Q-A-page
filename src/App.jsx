import Card from './components/Card'
import data from './data/data.json'
import { useState } from 'react'

export default function App() {
  const [list, setList] = useState(data)

  // Handle toggle buttons 
  function handleClick(indexTo) {
      // toggle value
      setList(prev => prev.map(
        (item, index) => indexTo === index ? {...item, show: !item.show} : item
      ))
  }

  return (
    <main className="relative h-screen flex justify-center items-center">
       <Card handleClick={handleClick} qList={list}/>
    </main>
  )
}

