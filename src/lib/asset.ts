export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

/** srcset for the rendered visuals, which are exported at several widths. */
export const visual = (name: string, widths = [640, 1200]) => ({
  src: asset(`images/visuals/${name}-${widths[widths.length - 1]}.webp`),
  srcSet: widths.map((w) => `${asset(`images/visuals/${name}-${w}.webp`)} ${w}w`).join(', '),
})
