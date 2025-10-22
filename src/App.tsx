import { useState } from 'react'
import './App.css'
import LoadingScreen from './components/layouts/LoadingScreen'
import Desktop from './components/layouts/Desktop';

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded ? <LoadingScreen onFinish={() => setLoaded(true)} /> : <Desktop />}
    </>
  )
}

export default App
