import { useEffect, useRef } from 'react'
import { startMotion } from './chip/motion'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => startMotion(canvas.current!), [])

  return (
    <>
      <div className="scene" aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  )
}

export default App
