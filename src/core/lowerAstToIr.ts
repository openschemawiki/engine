import type { Schema, TypeExpr } from "../parser/ast";
import type { IRModule, IRType } from "./ir";

export function lowerAstToIr(ast: Schema): IRModule {
  return {
    types: ast.types.map(t => ({
      name: t.name,
      type: lowerType(t.value),
    })),
  };
}

function lowerType(t: TypeExpr): IRType {
  switch (t.kind) {
    case "Ref":
      return { kind: "ref", name: t.name };
    case "Union":
      return { kind: "union", types: t.types.map(lowerType) };
  }
}
