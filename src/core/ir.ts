export type IRType =
  | { kind: "ref"; name: string }
  | { kind: "union"; types: IRType[] };

export interface IRTypeDecl {
  name: string;
  type: IRType;
}

export interface IRModule {
  types: IRTypeDecl[];
}
