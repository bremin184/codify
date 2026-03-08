// Simple JavaScript-based syntax highlighter for offline use
// Runs after document load to parse .code-box elements and wrap keywords in spans
document.addEventListener('DOMContentLoaded', () => {
    // Basic C# syntax definitions
    const csharpSyntax = {
        keywords: [
            'abstract', 'as', 'base', 'bool', 'break', 'byte', 'case', 'catch', 'char', 'checked',
            'class', 'const', 'continue', 'decimal', 'default', 'delegate', 'do', 'double', 'else',
            'enum', 'event', 'explicit', 'extern', 'false', 'finally', 'fixed', 'float', 'for',
            'foreach', 'goto', 'if', 'implicit', 'in', 'int', 'interface', 'internal', 'is', 'lock',
            'long', 'namespace', 'new', 'null', 'object', 'operator', 'out', 'override', 'params',
            'private', 'protected', 'public', 'readonly', 'ref', 'return', 'sbyte', 'sealed', 'short',
            'sizeof', 'stackalloc', 'static', 'string', 'struct', 'switch', 'this', 'throw', 'true',
            'try', 'typeof', 'uint', 'ulong', 'unchecked', 'unsafe', 'ushort', 'using', 'virtual',
            'void', 'volatile', 'while'
        ],
        types: ['Console', 'String', 'Int32', 'List', 'IEnumerable', 'Task', 'Exception', 'Program']
    };

    function highlightCSharp(code) {
        // Encode HTML basics first to prevent execution
        let processed = code
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        // 1. Strings (Must be done first to avoid replacing keywords inside strings)
        // Matches "anything here" 
        processed = processed.replace(/("(?:\\"|[^"])*")/g, '<span class="string">$1</span>');

        // 2. Single line comments //
        processed = processed.replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>');

        // 3. Multi-line comments /* */
        processed = processed.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="comment">$1</span>');

        // 4. Numbers
        processed = processed.replace(/\b(\d+(?:\.\d+)?(?:f|m|d)?)\b/g, '<span class="number">$1</span>');

        // 5. Types / Classes (Simple cap matching for this lightweight offline version)
        csharpSyntax.types.forEach(type => {
            // Negative lookahead (?![^<]*>) prevents matching inside an HTML tag we just created
            const regex = new RegExp(`\\b(${type})\\b(?![^<]*>)`, 'g');
            processed = processed.replace(regex, '<span class="type">$1</span>');
        });

        // 6. Keywords
        csharpSyntax.keywords.forEach(keyword => {
            // Negative lookahead ensures we don't grab keywords like "class" that are inside <span class="...">
            const regex = new RegExp(`\\b(${keyword})\\b(?![^<]*>)`, 'g');
            processed = processed.replace(regex, match => {
                return `<span class="keyword">${match}</span>`;
            });
        });

        // Clean up nested spans if any accidentally happened (e.g., keyword inside string string)
        // A more advanced parser would do tokenization, but regex is fine for simple W3C styling.
        // We handle this by replacing keywords inside strings back to unformatted text.
        processed = processed.replace(/(<span class="string">.*?)(<span class="keyword">)(.*?)(<\/span>)(.*?<\/span>)/g, "$1$3$5");

        return processed;
    }

    // Apply to all code boxes
    const codeBoxes = document.querySelectorAll('.code-box');
    codeBoxes.forEach(box => {
        // Only process if it hasn't been manually formatted already
        if (!box.querySelector('span')) {
            const rawCode = box.textContent;
            box.innerHTML = highlightCSharp(rawCode);
        }
    });
});
