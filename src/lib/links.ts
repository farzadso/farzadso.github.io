/**
 * Attributes for a link that leaves the site. Anything not http(s), such as a
 * mailto: or an in-page anchor, is left alone.
 */
export function external(href: string, rel?: string) {
  if (!/^https?:\/\//.test(href)) return rel ? { rel } : {};
  return {
    target: '_blank',
    rel: ['noopener', 'noreferrer', rel].filter(Boolean).join(' '),
  };
}
