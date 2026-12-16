const ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeCode(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ENTITIES[char] ?? char);
}

const CODE_PATTERN =
  /(\/\/.*|#.*)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`)|\b(import|from|export|default|const|let|var|function|return|if|else|for|async|await|new|class|extends|interface|type|public|private|readonly|true|false|null|undefined)\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*(?=\()/g;

const JSON_PATTERN =
  /("(?:[^"\\]|\\.)*")(?=\s*:)|("(?:[^"\\]|\\.)*")|\b(true|false|null)\b|\b\d+(?:\.\d+)?\b/g;

type Classify = (groups: (string | undefined)[]) => string;

function classifyCode(groups: (string | undefined)[]): string {
  const [comment, string, keyword, number] = groups;
  if (comment) return 'token-comment';
  if (string) return 'token-string';
  if (keyword) return 'token-keyword';
  if (number) return 'token-number';
  return 'token-function';
}

function classifyJson(groups: (string | undefined)[]): string {
  const [property, string, keyword, number] = groups;
  if (property) return 'token-property';
  if (string) return 'token-string';
  if (keyword) return 'token-keyword';
  if (number) return 'token-number';
  return 'token-string';
}

function tokenize(value: string, pattern: RegExp, classify: Classify): string {
  const regex = new RegExp(pattern.source, pattern.flags);
  regex.lastIndex = 0;
  let result = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(value)) !== null) {
    if (match.index > lastIndex) {
      result += escapeCode(value.slice(lastIndex, match.index));
    }
    const [full, ...groups] = match;
    result += `<span class="${classify(groups)}">${escapeCode(full)}</span>`;
    lastIndex = match.index + full.length;
    if (full.length === 0) regex.lastIndex += 1;
  }
  result += escapeCode(value.slice(lastIndex));
  return result;
}

export function highlightCode(value: string, language: string): string {
  if (language === 'json') {
    return tokenize(value, JSON_PATTERN, classifyJson);
  }
  return tokenize(value, CODE_PATTERN, classifyCode);
}

export function renderCodeLinesHtml(code: string, language: string): string {
  return code
    .split('\n')
    .map((line, index) =>
      `<div class="code-editor__line" data-code-line><span class="code-editor__number" aria-hidden="true">${index + 1}</span><code class="code-editor__text">${highlightCode(line || ' ', language)}</code></div>`,
    )
    .join('');
}
