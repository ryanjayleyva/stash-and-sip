/**
 * Minimal Lua tokenizer for mdsvex. twinkleplop ships no Lua grammar, so this
 * renders the same `tok <type>` spans the other languages use and the theme in
 * src/styles/syntax.css picks them up.
 */

const KEYWORDS = new Set([
  'and',
  'break',
  'do',
  'else',
  'elseif',
  'end',
  'for',
  'function',
  'goto',
  'if',
  'in',
  'local',
  'not',
  'or',
  'repeat',
  'return',
  'then',
  'until',
  'while',
])

const CONSTANTS = new Set(['true', 'false', 'nil'])

const BUILTINS = new Set([
  'assert',
  'error',
  'ipairs',
  'next',
  'pairs',
  'pcall',
  'print',
  'require',
  'select',
  'setmetatable',
  'getmetatable',
  'tonumber',
  'tostring',
  'type',
  'unpack',
  'string',
  'table',
  'math',
  'os',
  'io',
  'utf8',
  'coroutine',
  'debug',
  'package',
  'self',
  '_G',
])

// Order matters: long brackets and comments before plain strings and operators.
const TOKEN =
  /(?<comment>--\[(?<ce>=*)\[[\s\S]*?\]\k<ce>\]|--[^\n]*)|(?<string>\[(?<se>=*)\[[\s\S]*?\]\k<se>\]|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*')|(?<number>\b0[xX][\da-fA-F.]+(?:[pP][+-]?\d+)?\b|\b\d+\.?\d*(?:[eE][+-]?\d+)?\b|\.\d+(?:[eE][+-]?\d+)?\b)|(?<word>[A-Za-z_][A-Za-z_\d]*)|(?<operator>\.\.\.|\.\.|==|~=|<=|>=|::|<<|>>|\/\/|[-+*/%^#&~|<>=])/g

const escape_html = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Multi-line tokens are split so every line can sit in its own `l` span.
const span = (type: string, text: string) =>
  text
    .split('\n')
    .map(part => `<span class="tok ${type}">${escape_html(part)}</span>`)
    .join('\n')

export function lua(code: string): string {
  let out = ''
  let last = 0

  for (const match of code.matchAll(TOKEN)) {
    const { comment, string, number, word, operator } = match.groups ?? {}
    out += escape_html(code.slice(last, match.index))
    last = match.index + match[0].length

    if (comment !== undefined) out += span('comment', comment)
    else if (string !== undefined) out += span('string', string)
    else if (number !== undefined) out += span('number', number)
    else if (operator !== undefined) out += span('operator', operator)
    else if (word !== undefined) {
      if (KEYWORDS.has(word)) out += span('keyword', word)
      else if (CONSTANTS.has(word)) out += span('constant', word)
      else if (BUILTINS.has(word)) out += span('builtin', word)
      else out += escape_html(word)
    }
  }

  out += escape_html(code.slice(last))

  const lines = out
    .replace(/\n$/, '')
    .split('\n')
    .map(line => `<span class="l">${line}</span>`)
    .join('\n')

  return `<pre class="twinkleplop language-lua" data-language="lua"><code>${lines}</code></pre>`
}
