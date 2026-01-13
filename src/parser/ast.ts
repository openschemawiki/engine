export type TypeExpr =
  | { kind: "Ref"; name: string }
  | { kind: "Union"; types: TypeExpr[] };

export interface TypeDecl {
  name: string;
  value: TypeExpr;
}

export interface Schema {
  types: TypeDecl[];
}
