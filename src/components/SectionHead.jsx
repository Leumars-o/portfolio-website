import RevealText from './ui/RevealText';

// "(01) Eyebrow" + big heading, with an optional count like "(04)".
export default function SectionHead({ index, eyebrow, title, count, light = false, children }) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-end">
      <p className={`eyebrow md:col-span-3 ${light ? 'text-paper/50' : 'text-dim'}`}>
        ({String(index).padStart(2, '0')}) {eyebrow}
      </p>
      <div className="md:col-span-9">
        <h2 className="flex items-start gap-3 text-h1 font-semibold">
          <RevealText as="span">{title}</RevealText>
          {count != null && (
            <span className={`eyebrow mt-[0.6em] ${light ? 'text-paper/50' : 'text-dim'}`}>
              ({String(count).padStart(2, '0')})
            </span>
          )}
        </h2>
        {children}
      </div>
    </div>
  );
}
