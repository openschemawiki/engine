import type { CSTNode } from "./cst";
import type { Schema, TypeDecl, TypeExpr } from "./ast";

export function lowerSchema(cst: CSTNode): Schema {
  if (cst.kind !== "Schema") throw new Error("Expected Schema");
  return { types: cst.body.map(lowerTypeDecl) };
}

function lowerTypeDecl(n: CSTNode): TypeDecl {
  if (n.kind !== "TypeDecl") throw new Error("Expected TypeDecl");
  return {
    name: n.name.value!,
    value: lowerType(n.value),
  };
}

function lowerType(n: CSTNode): TypeExpr {
  switch (n.kind) {
    case "Ref":
      return { kind: "Ref", name: n.name.value! };
    case "Union":
      return { kind: "Union", types: n.types.map(lowerType) };
    default:
      throw new Error(`Invalid type node ${n.kind}`);
  }
}
