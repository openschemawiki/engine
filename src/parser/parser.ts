import { type Token, TokenKind } from "../lexer/token";
import type { CSTNode } from "./cst";

export class Parser {
  i = 0;
  constructor(private tokens: Token[]) {}

  peek(n = 0) { return this.tokens[this.i + n]; }
  next() { return this.tokens[this.i++]; }
  expect(kind: TokenKind, value?: string) {
    const t = this.next();
    if (t.kind !== kind || (value && t.value !== value))
      throw new Error(`Unexpected token`);
    return t;
  }

  parseSchema(): CSTNode {
    const body: CSTNode[] = [];
    while (this.peek().kind !== TokenKind.EOF) {
      body.push(this.parseTypeDecl());
    }
    return { kind: "Schema", body };
  }

  parseTypeDecl(): CSTNode {
    this.expect(TokenKind.Keyword, "type");
    const name = this.expect(TokenKind.Identifier);
    this.expect(TokenKind.Operator, "=");
    const value = this.parseType();
    return { kind: "TypeDecl", name, value };
  }

  parseType(): CSTNode {
    let left = this.parseAtom();
    if (this.peek().value === "|") {
      const types = [left];
      while (this.peek().value === "|") {
        this.next();
        types.push(this.parseAtom());
      }
      return { kind: "Union", types };
    }
    return left;
  }

  parseAtom(): CSTNode {
    const t = this.peek();
    if (t.kind === TokenKind.Identifier)
      return { kind: "Ref", name: this.next() };
    return { kind: "Literal", token: this.next() };
  }
}
