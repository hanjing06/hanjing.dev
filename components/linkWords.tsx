/**
 * Turns every word or phrase listed in `links` into a link (opened in a new
 * tab). Used for the about paragraphs, the ID card and the project overviews,
 * whose text is plain strings shared with the desk terminal.
 */
export function linkWords(text: string, links: Record<string, string>, className: string) {
  const phrases = Object.keys(links);
  if (!phrases.length) return text;
  const pattern = new RegExp(`(${phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`);
  return text.split(pattern).map((part, i) =>
    links[part] ? (
      <a key={i} href={links[part]} target="_blank" rel="noopener noreferrer" className={className}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}
