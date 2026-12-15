interface ReceivedProps {
  playing: boolean
  startStopSound: () => void
}

const PlayButton = ({ playing, startStopSound }: ReceivedProps) => {
  return (
    <button
      type="button"
      className="m-2 mb-0 min-h-11 min-w-16 rounded border-2 bg-red-600 px-3 py-2 text-white hover:bg-red-700 focus-visible:outline-offset-2"
      onClick={startStopSound}
      aria-label={playing ? 'Stop metronome' : 'Start metronome'}
      aria-pressed={playing}
    >
      {playing ? 'STOP' : 'PLAY'}
    </button>
  )
}

export default PlayButton
