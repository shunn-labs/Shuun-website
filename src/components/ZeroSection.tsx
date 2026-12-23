import { Photo } from './Photo'

const layer = 'absolute inset-0 h-full w-full object-cover'
const sizes = '(min-width: 64rem) 45rem, 90vw'

/**
 * What the name means, told inside one circle. Scrolling opens each picture
 * out of the last; without scroll timelines it rests on the forest.
 */
export function ZeroSection() {
  return (
    <section aria-label="What our name means" className="zero border-t border-line">
      <div className="zero-stage wrap grid content-center items-center gap-x-16 gap-y-8 py-10 lg:grid-cols-2">
        <div className="relative mx-auto aspect-square w-[min(100%,42svh)] rounded-full ring-2 ring-marigold ring-offset-[0.75rem] ring-offset-paper lg:order-last lg:w-[min(100%,68svh)] lg:ring-offset-[1.25rem]">
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <Photo name="eroded-soil" sizes={sizes} alt="Bare, eroded soil." className={layer} />
            <div className="zero-open zero-2 absolute inset-0">
              <Photo name="seedlings" sizes={sizes} alt="Tree seedlings." className={layer} />
            </div>
            <div className="zero-open zero-3 absolute inset-0">
              <Photo name="stand" sizes={sizes} alt="A stand of tall trees." className={layer} />
            </div>
          </div>
        </div>
        <div>
          <h2 className="title-1">
            <span lang="hi" className="font-medium tracking-normal">शून्य</span> means zero.
          </h2>
          <div className="title-3 mt-6 space-y-1.5 text-moss lg:mt-10 lg:space-y-3">
            <p>It starts as bare ground.</p>
            <p className="zero-line zero-2">Then a seedling.</p>
            <p className="zero-line zero-3">Then a forest, counted tree by tree.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
