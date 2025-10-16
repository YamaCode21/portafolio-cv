import { useState } from 'react'
import './App.css'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <LoadingScreen onFinish={() => setLoaded(true)} />
    </>
  )
}

export default App
