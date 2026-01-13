// tests/lexer-parser-ir.test.ts
import { describe, it, expect } from "bun:test";
import { lex } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";
import { lowerSchema } from "../src/parser/lower";
import { lowerAstToIr } from "../src/core/lowerAstToIr";

describe("schema → IR", () => {
  it("parses unions and refs", () => {
    const src = `
      type User = Admin | Guest
      type Admin = User
    `;

    const tokens = lex(src);
    const parser = new Parser(tokens);
    const cst = parser.parseSchema();
    const ast = lowerSchema(cst);
		const ir = lowerAstToIr(ast);
    
		console.log(JSON.stringify(ir, null, 4))

		expect(ir.types).toHaveLength(2);
    expect(ir.types[0].name).toBe("User");
    expect(ir.types[0].type.kind).toBe("union");
    expect(ir.types[1].type.kind).toBe("ref");
  });
});
