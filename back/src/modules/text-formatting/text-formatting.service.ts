import {Injectable} from '@nestjs/common';
import {ESCAPE_CHARS, MARKDOWN_SYNTAX, TEXT_ENTITIES} from "./special-chars";

@Injectable()
export class TextFormattingService {

    toPlainText(input: string): string {
        let text = input

        // Passe 0 : caractères de contrôle et espaces bizarres
        text = this.cleanWhitespace(text)

        // Passe 1 : balises
        text = this.stripTags(text)

        // Passe 2 : markdown
        text = this.stripMarkdown(text)

        // Passe 3 : entités
        text = this.replaceEntities(text)

        // Passe 4 : échappements
        text = this.replaceEscapes(text)

        return text.trim()
    }

    private stripTags(text: string): string {
        return text.replace(/<[^>]*>/g, '')
    }

    private stripMarkdown(text: string): string {
        MARKDOWN_SYNTAX.forEach(char => text = text.replaceAll(char, ''))
        return text
    }

    private replaceEntities(text: string): string {
        Object.entries(TEXT_ENTITIES).forEach(([entity, char]) =>
            text = text.replaceAll(entity, char)
        )
        return text
    }

    private replaceEscapes(text: string): string {
        Object.entries(ESCAPE_CHARS).forEach(([escape, char]) =>
            text = text.replaceAll(escape, char)
        )
        return text
    }

    private cleanWhitespace(text: string): string {
        // Remplace les espaces non-breaking, tabs, et caractères de contrôle
        return text
            .replace(/[\u00A0\u2000-\u200B\u202F\u205F]/g, ' ') // espaces spéciaux → espace normal
            .replace(/[\x00-\x1F\x7F]/g, '') // caractères de contrôle ASCII
            .replace(/\s+/g, ' ') // espaces multiples → un seul
    }
}
