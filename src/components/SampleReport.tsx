const ROWS = [
  ['T-0141', 'Sal', '14.2 m', '18.7 cm'],
  ['T-0142', 'Teak', '17.6 m', '24.1 cm'],
  ['T-0143', 'Mahua', '12.9 m', '21.8 cm'],
  ['T-0144', 'Neem', '11.8 m', '19.0 cm'],
]

/** What a per-tree report looks like. Every value is a sample and is marked so. */
export function SampleReport() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 text-ink shadow-2xl sm:p-5">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-xl font-medium tracking-tight">Per-tree report</p>
        <p className="text-sm text-muted">Sample data</p>
      </div>
      <table className="mt-2 w-full text-left text-[0.9375rem] tabular-nums">
        <thead className="text-sm text-muted">
          <tr className="border-b border-line">
            {['Tree', 'Species', 'Height', 'Trunk'].map((h) => (
              <th key={h} className="py-1.5 font-normal last:text-right">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row[0]} className="border-b border-line last:border-0">
              {row.map((cell) => (
                <td key={cell} className="py-1.5 last:text-right">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
