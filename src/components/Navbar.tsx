import DarkmodeIcon from './DarkModeicon'
import LightmodeIcon from './LightModeicon'

export const Navbar = ({
  darkmode,
  toggleDarkMode,
}: {
  darkmode: boolean
  toggleDarkMode: () => void
}) => {
  return (
    <header className="mt-2 flex w-full items-center justify-between">
      <h1 className="m-auto text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
        Metronome
      </h1>
      <button
        type="button"
        onClick={toggleDarkMode}
        className="flex min-h-11 min-w-11 items-center justify-center rounded focus-visible:outline-offset-2"
        aria-label={darkmode ? 'Switch to light theme' : 'Switch to dark theme'}
        aria-pressed={darkmode}
      >
        <span aria-hidden="true">
          {darkmode ? (
            <DarkmodeIcon className="fill-white" />
          ) : (
            <LightmodeIcon className="fill-slate-900" />
          )}
        </span>
      </button>
    </header>
  )
}
