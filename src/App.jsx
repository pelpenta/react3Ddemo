import React, { useRef, useState } from 'react'
import Scene from './components/Scene'
import HUD from './components/HUD'
import Grain from './components/Grain'

const App = () => {
  const [locked, setLocked] = useState(false)
  const [entered, setEntered] = useState(false)
  const [room, setRoom] = useState(0)
  const controls = useRef(null)

  const handleEnter = () => {
    setEntered(true)
    controls.current?.lock()
  }

  return (
    <main className="stage">
      <Scene
        locked={locked}
        onReady={(c) => (controls.current = c)}
        onLock={() => setLocked(true)}
        onUnlock={() => setLocked(false)}
        onRoom={setRoom}
      />
      <HUD locked={locked} room={room} entered={entered} onEnter={handleEnter} />
      <Grain />
    </main>
  )
}

export default App
