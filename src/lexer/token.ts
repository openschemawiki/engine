export type Span = { start: number; end: number };

export enum TokenKind {
  Identifier,
  Number,
  String,

  Keyword,
  Operator,
  Punctuation,

  EOF,
}

export interface Token {
  kind: TokenKind;
  value?: string;
  span: Span;
}
