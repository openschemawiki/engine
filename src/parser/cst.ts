import type { Token } from "../lexer/token";

export type CSTNode =
  | { kind: "Schema"; body: CSTNode[] }
  | { kind: "TypeDecl"; name: Token; value: CSTNode }
  | { kind: "Union"; types: CSTNode[] }
  | { kind: "Ref"; name: Token }
  | { kind: "Literal"; token: Token };
