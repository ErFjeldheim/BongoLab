const SUPERSCRIPT_MAP: Record<string, string> = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "⁻": "-",
  "⁺": "+",
};

/**
 * Normalizes Norwegian / math shorthand into a pure arithmetic expression string.
 * Examples:
 *  - "5²" -> "5^(2)"
 *  - "2⁻¹" -> "2^(-1)"
 *  - "1 500 kr" -> "1500"
 *  - "33,3 %" -> "33.3"
 *  - "4,8 · 10⁶" -> "4.8*10^(6)"
 *  - "1/2" -> "1/2"
 *  - "√100" -> "sqrt(100)"
 */
function normalizeExpression(raw: string): string {
  let s = raw.trim();
  if (!s) return "";

  // If the student wrote an equation or conclusion like "x = 5" or "5² = 25", take the final value after "="
  if (s.includes("=")) {
    const parts = s.split("=");
    s = parts[parts.length - 1].trim();
  }

  // Strip optional leading label like "Svar:" or "ca."
  s = s.replace(/^(?:svar\s*:\s*|ca\.?\s*)/i, "");

  // Convert Unicode superscript runs like ² or ⁻¹ into ^(...)
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (match) => {
    const converted = Array.from(match)
      .map((ch) => SUPERSCRIPT_MAP[ch] ?? "")
      .join("");
    return `^(${converted})`;
  });

  // Replace Norwegian math symbols
  s = s
    .replace(/,/g, ".")
    .replace(/[·×]/g, "*")
    .replace(/[÷:]/g, "/")
    .replace(/[−–—]/g, "-")
    .replace(/√\s*(\d+(?:\.\d+)?)/g, "sqrt($1)")
    .replace(/√\s*\(/g, "sqrt(");

  // Remove trailing units/words like "kr", "%", "°C", "minutter", "økter", "Bq", "poeng"
  s = s.replace(/\s*(?:kr\.?|%|°\s*c|minutter|min|timer|økter|blodlegemer|poeng|bq|stk|m|cm|km|g|kg)\s*$/i, "");

  // Remove spaces (handles Norwegian thousand separator like "1 500" or "25 000")
  s = s.replace(/\s+/g, "");

  // Support implicit multiplication like 2(3+4) or 2sqrt(9)
  s = s.replace(/(\d|\))(?=\(|sqrt)/gi, "$1*");

  return s;
}

class ExpressionParser {
  private pos = 0;
  private readonly src: string;

  constructor(src: string) {
    this.src = src;
  }

  parse(): number {
    const val = this.parseAddSub();
    if (this.pos !== this.src.length) {
      throw new Error("Unexpected token");
    }
    return val;
  }

  private peek(): string {
    return this.src[this.pos] ?? "";
  }

  private parseAddSub(): number {
    let left = this.parseMulDiv();
    while (this.peek() === "+" || this.peek() === "-") {
      const op = this.src[this.pos++];
      const right = this.parseMulDiv();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }

  private parseMulDiv(): number {
    let left = this.parseUnary();
    while (this.peek() === "*" || this.peek() === "/") {
      const op = this.src[this.pos++];
      const right = this.parseUnary();
      if (op === "/") {
        if (right === 0) throw new Error("Division by zero");
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  private parseUnary(): number {
    if (this.peek() === "+") {
      this.pos++;
      return this.parseUnary();
    }
    if (this.peek() === "-") {
      this.pos++;
      return -this.parseUnary();
    }
    return this.parsePower();
  }

  private parsePower(): number {
    const base = this.parsePrimary();
    if (this.peek() === "^") {
      this.pos++;
      const exp = this.parseUnary();
      return Math.pow(base, exp);
    }
    return base;
  }

  private parsePrimary(): number {
    if (this.src.slice(this.pos, this.pos + 4).toLowerCase() === "sqrt") {
      this.pos += 4;
      if (this.peek() !== "(") throw new Error("Expected ( after sqrt");
      this.pos++;
      const inner = this.parseAddSub();
      if (this.peek() !== ")") throw new Error("Expected )");
      this.pos++;
      if (inner < 0) throw new Error("Negative sqrt");
      return Math.sqrt(inner);
    }

    if (this.peek() === "(") {
      this.pos++;
      const inner = this.parseAddSub();
      if (this.peek() !== ")") throw new Error("Expected )");
      this.pos++;
      return inner;
    }

    const start = this.pos;
    let seenDot = false;
    while (this.pos < this.src.length) {
      const ch = this.src[this.pos];
      if (ch >= "0" && ch <= "9") {
        this.pos++;
      } else if (ch === "." && !seenDot) {
        seenDot = true;
        this.pos++;
      } else {
        break;
      }
    }

    if (this.pos === start) {
      throw new Error("Expected number");
    }

    const num = Number(this.src.slice(start, this.pos));
    if (Number.isNaN(num)) throw new Error("Invalid number");
    return num;
  }
}

/**
 * Safely evaluates a numeric or math-expression answer (e.g. "25", "5²", "5^2", "1/2", "1 500 kr").
 * Returns null if input cannot be parsed to a finite number.
 */
export function parseMathAnswer(raw: string | undefined): number | null {
  if (!raw) return null;
  const expr = normalizeExpression(raw);
  if (!expr) return null;

  try {
    const parser = new ExpressionParser(expr);
    const val = parser.parse();
    return Number.isFinite(val) ? val : null;
  } catch {
    return null;
  }
}

/**
 * Checks whether a student's raw numeric/math expression matches target within tolerance.
 */
export function isNumericAnswerCorrect(
  raw: string | undefined,
  target: number,
  tolerance = 0.05
): boolean {
  const parsed = parseMathAnswer(raw);
  if (parsed === null) return false;
  return Math.abs(parsed - target) <= tolerance;
}
