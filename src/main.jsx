import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// StrictMode は外している。R3F の useFrame / PointerLockControls が
// 開発時に二重マウントされ、移動が二重に走るのを避けるため。
ReactDOM.createRoot(document.getElementById('root')).render(<App />)
