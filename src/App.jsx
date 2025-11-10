import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Quiz from './components/Quiz'
import Results from './components/Results'
function App() {

  return (
    <>
      <div className="container">
        <h1>Quiz vui lập trình</h1>
        <Quiz></Quiz>
      </div>
    </>
  )
}

export default App
