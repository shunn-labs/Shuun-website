import { useRef, useState } from 'react'
import { PlayIcon } from './icons/Icons'
import { Photo } from './Photo'

const FILM = {
  src: '/videos/shuun-labs-film.mp4',
  length: '1:13',
}

export function FilmSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  function play() {
    setStarted(true)
    // If the browser refuses, the native controls are already showing.
    videoRef.current?.play().catch(() => {})
  }

  return (
    <section
      aria-label="Film"
      className="wrap grid items-center gap-x-14 gap-y-8 pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:pt-32"
    >
      <div>
        <h2 className="title-2">Measure. Act. Prove.</h2>
        <p className="mt-5 max-w-xs text-lg text-muted">
          The closed loop we&apos;re building, from the first flight to the final report.
        </p>
      </div>
      <div className="panel relative bg-black">
      {/* Never plays unasked: 13 MB with a soundtrack should not arrive uninvited. */}
      <video
        ref={videoRef}
        className={`mx-auto aspect-video w-full ${started ? 'object-contain' : 'object-cover'}`}
        playsInline
        preload="none"
        controls={started}
      >
        <source src={FILM.src} type="video/mp4" />
        Your browser can&apos;t play this video. <a href={FILM.src}>Download it instead.</a>
      </video>
      {!started && (
        <button
          type="button"
          onClick={play}
          aria-label="Play the film"
          className="group absolute inset-0 grid cursor-pointer place-items-center"
        >
          <Photo
            name="plantation-hill"
            sizes="(min-width: 64rem) 60vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover" />
          <span className="relative btn btn-marigold min-h-16 px-8 text-lg group-hover:bg-[#ffcd70]">
            <PlayIcon className="h-6 w-6" />
            Watch the film
            <span className="font-normal opacity-70">{FILM.length}</span>
          </span>
        </button>
      )}
      </div>
    </section>
  )
}
