import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MoodWeather from './MoodWeather'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MoodWeather />
  </StrictMode>,
)