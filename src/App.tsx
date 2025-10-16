import { useState } from 'react'
import './App.css'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded ? <LoadingScreen onFinish={() => setLoaded(true)} />: <div/>}
    </>
  )
}

export default App
