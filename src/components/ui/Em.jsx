/** Serif-italic emphasis used inside headings (the webvanta2.html "h1 em" treatment). */
export default function Em({ children }) {
  return <em className="font-display text-[1.08em] font-normal italic">{children}</em>;
}
