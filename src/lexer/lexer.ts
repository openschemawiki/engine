// lexer/lexer.ts
import { Cursor } from "./cursor";
import { type Token, TokenKind } from "./token";
import { KEYWORDS } from "./keywords";
import { OPERATORS } from "./operators";

const OPS = [...OPERATORS].sort((a, b) => b.length - a.length);

export function lex(src: string): Token[] {
  const c = new Cursor(src);
  const out: Token[] = [];

  while (!c.eof()) {
    const start = c.i;
    const ch = c.peek();

    // whitespace
    if (/\s/.test(ch)) { c.next(); continue; }

    // line comment //
    if (ch === "/" && c.peek(1) === "/") {
      while (!c.eof() && c.next() !== "\n") {}
      continue;
    }

    // block comment /* */
    if (ch === "/" && c.peek(1) === "*") {
      c.next(); c.next();
      while (!c.eof() && !(c.peek() === "*" && c.peek(1) === "/")) c.next();
      c.next(); c.next();
      continue;
    }

    // identifier / keyword
    if (/[a-zA-Z_]/.test(ch)) {
      let v = "";
      while (/[a-zA-Z0-9_]/.test(c.peek())) v += c.next();
      out.push({
        kind: KEYWORDS.has(v) ? TokenKind.Keyword : TokenKind.Identifier,
        value: v,
        span: { start, end: c.i },
      });
      continue;
    }

    // number
    if (/\d/.test(ch)) {
      let v = "";
      while (/\d/.test(c.peek())) v += c.next();
      out.push({
        kind: TokenKind.Number,
        value: v,
        span: { start, end: c.i },
      });
      continue;
    }

    // string
    if (ch === `"`) {
      c.next();
      let v = "";
      while (!c.eof() && c.peek() !== `"`) v += c.next();
      c.next();
      out.push({
        kind: TokenKind.String,
        value: v,
        span: { start, end: c.i },
      });
      continue;
    }

    // operators (max munch)
    const op = OPS.find(o => src.startsWith(o, c.i));
    if (op) {
      c.i += op.length;
      out.push({
        kind: TokenKind.Operator,
        value: op,
        span: { start, end: c.i },
      });
      continue;
    }

    throw new Error(`Unexpected character '${ch}' at ${c.i}`);
  }

  out.push({ kind: TokenKind.EOF, span: { start: c.i, end: c.i } });
  return out;
}
