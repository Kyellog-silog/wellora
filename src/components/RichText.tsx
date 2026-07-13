// Renders text with lightweight **bold** and __underline__ markdown spans —
// used to preserve the reference funnel's <strong>/.underline emphasis without
// a heavier rich-text data model.
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*.*?\*\*|__.*?__)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('__') && part.endsWith('__')) {
          return (
            <span key={i} className="underline">
              {part.slice(2, -2)}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
