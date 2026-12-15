interface ReceivedProps {
  beatsPerMeasure: number
  handleTempo: (value: number) => void
}

const Tempo = ({ beatsPerMeasure, handleTempo }: ReceivedProps) => {
  return (
    <div className="m-2 flex w-full flex-wrap items-center gap-3">
      <label htmlFor="beatSpeed" className="font-semibold">
        Time signature
      </label>
      <select
        id="beatSpeed"
        name="time-signature"
        className="min-h-11 rounded bg-slate-700 px-3 py-2 text-white focus-visible:outline-offset-2 dark:bg-slate-950"
        value={beatsPerMeasure}
        onChange={(event) => handleTempo(Number.parseInt(event.target.value, 10))}
      >
        <option value="1">1/4</option>
        <option value="2">2/4</option>
        <option value="3">3/4</option>
        <option value="4">4/4</option>
      </select>
    </div>
  )
}

export default Tempo
