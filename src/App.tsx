import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import './App.css'
import Metronome from './Metronome'

const App = () => {
  const [darkmode, setDarkmode] = useState(false)

  const toggleDarkMode = (): void => {
    setDarkmode((previous) => {
      const next = !previous
      localStorage.theme = String(next)
      return next
    })
  }

  useEffect(() => {
    setDarkmode(localStorage.theme === 'true')
  }, [])

  return (
    <div className={darkmode ? 'dark min-h-screen' : 'min-h-screen'}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-3 focus:text-slate-900 focus:shadow-lg"
      >
        Skip to metronome controls
      </a>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 items-center justify-items-center gap-5">
          <Navbar darkmode={darkmode} toggleDarkMode={toggleDarkMode} />
          <main
            id="main-content"
            tabIndex={-1}
            aria-label="Metronome controls"
            className="w-full rounded-md bg-white p-6 shadow-lg focus:outline-none dark:bg-slate-900"
          >
            <Metronome />
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
