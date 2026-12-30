import dims from '@/data/images.json'

const WIDTHS = [640, 1080, 1800]

/** Responsive <img> attributes for a photograph in /public/images. */
export function photo(name, sizes = '100vw') {
  const [width, height] = dims[name]
  return {
    src: `/images/${name}-1080.webp`,
    srcSet: WIDTHS.map((w) => `/images/${name}-${w}.webp ${w}w`).join(', '),
    sizes,
    width,
    height,
  }
}
