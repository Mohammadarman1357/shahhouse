// Pure CSS marquee. The word list is rendered twice so the -50% translate loops seamlessly.
export default function Marquee({ words, className = '' }) {
  const row = (suffix) =>
    words.map((word) => (
      <span key={`${word}-${suffix}`} className="flex items-center gap-8 pr-8">
        <span>{word}</span>
        <span aria-hidden="true">✱</span>
      </span>
    ));

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <div className="marquee-track whitespace-nowrap">
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}
