interface ReceivedProps {
  bpm: number
  handleBpmChange: (value: number) => void
}

const Slider = ({ bpm, handleBpmChange }: ReceivedProps) => {
  return (
    <div className="mb-4 flex w-full flex-col gap-2 rounded bg-slate-500 p-3 text-white dark:bg-slate-200 dark:text-slate-900">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor="tempo-bpm" className="font-semibold">
          Tempo
        </label>
        <output id="tempo-value" htmlFor="tempo-bpm" className="font-mono text-sm" aria-live="off">
          {bpm} BPM
        </output>
      </div>
      <input
        id="tempo-bpm"
        name="tempo-bpm"
        type="range"
        min={30}
        max={240}
        step={1}
        value={bpm}
        aria-valuetext={`${bpm} beats per minute`}
        onChange={(event) => handleBpmChange(Number.parseInt(event.target.value, 10))}
        className="min-h-11 w-full cursor-pointer accent-emerald-700"
      />
    </div>
  )
}

export default Slider
