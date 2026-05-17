export function titleCase(str: string): string {
  if (!str) return str
  return str
    .split(/(\s+|[-/])/)
    .map((part) => {
      if (/^(\s+|[-/])$/.test(part)) return part
      return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
    })
    .join("")
}
