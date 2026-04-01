// 1. Regex pour TOUTES les balises (HTML, XML, MD titles...)
export function replaceTag(text: string): string {
    return text.replace(/<[^>]*>/g, "")
}

// 2. Dico pour les caractères Markdown (pas des balises)
export const MARKDOWN_SYNTAX: string[] = [
    "**", "__", "*", "_", "~~",
    "`", "```", ">", "---", "***",
    "![", "](", "[", "](", " - ", "* ", "+ "
]

// 3. Dico pour les entités (HTML + XML confondus, y'a pas de conflit)
export const TEXT_ENTITIES: Record<string, string> = {
    "&amp;": "&",
    "&nbsp;": " ",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&apos;": "'",
    "&mdash;": "—",
    "&ndash;": "–",
    "&hellip;": "…",
    "&bull;": "•",
    "&copy;": "©",
    "&reg;": "®",
    "&trade;": "™",
    "&euro;": "€",
    "&laquo;": "«",
    "&raquo;": "»",
}

// 4. Caractères d'échappement JS/JSON
export const ESCAPE_CHARS: Record<string, string> = {
    "\\n": " ",
    "\\t": " ",
    "\\r": "",
    "\\\"": '"',
    "\\'": "'",
    "\\\\": "\\",
}