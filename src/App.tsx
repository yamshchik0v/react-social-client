import { useState } from 'react'
import './App.css'
import { Button } from '@heroui/button'

function App() {
  const [count, setCount] = useState<number>(0)
  function onCLick() {
    setCount(prev => prev + 1)
  }
  return (
    <>
      <Button className='m-10' onPress={onCLick} color="primary">
        Hello Click me <b>{count}</b>
      </Button>
    </>
  )
}

export default App

