import { Photo } from './Photo'

/** Crowns in the canopy photo, as percentages of it: centre x, centre y, width. */
const CROWNS = [
  [56, 32.5, 13],
  [70, 67.5, 11.5],
  [46.5, 61.5, 11],
  [81.5, 41.5, 11],
  [72, 21, 10],
  [31.5, 29, 6.5],
  [64, 41.5, 8],
  [11.5, 56, 15],
  [62, 79, 6],
  [27, 36.5, 7],
]

/** Real canopy from above, with each crown picked out in turn. */
export function CanopyScan() {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden [container-type:size]">
      <div className="relative aspect-4/3 w-[max(100cqw,133.34cqh)] shrink-0">
        <Photo
          name="canopy"
          sizes="(min-width: 64rem) 60vw, 130vw"
          alt="Forest canopy seen from directly above, with individual tree crowns outlined."
          className="h-full w-full object-cover brightness-110"
        />
        {CROWNS.map(([x, y, w], i) => (
          <span
            key={i}
            aria-hidden="true"
            className="crown absolute aspect-square rounded-full border-2 border-marigold bg-marigold/10"
            style={{
              left: `${x - w / 2}%`,
              top: `${y}%`,
              width: `${w}%`,
              translate: '0 -50%',
              animationDelay: `${i * 0.35}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
