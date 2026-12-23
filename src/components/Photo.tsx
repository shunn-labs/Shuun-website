interface PhotoProps {
  /** File stem in public/photos; each photo exists at 1200 and 2400 px. */
  name: string
  alt?: string
  className?: string
  /** How wide the photo is drawn, for picking the right file. */
  sizes?: string
  eager?: boolean
}

export function Photo({ name, alt = '', className, sizes = '100vw', eager }: PhotoProps) {
  return (
    <img
      src={`/photos/${name}-2400.avif`}
      srcSet={`/photos/${name}-1200.avif 1200w, /photos/${name}-2400.avif 2400w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      className={className}
    />
  )
}
