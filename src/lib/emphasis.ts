const ESCAPE: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
};

/**
 * Turns `**like this**` into <strong>, escaping everything else. Lets the
 * copy in site.ts carry its own emphasis without reaching for a markdown
 * dependency or hand-writing HTML in a data file.
 */
export function emphasise(text: string): string {
  return text
    .replace(/[&<>"]/g, (c) => ESCAPE[c]!)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
