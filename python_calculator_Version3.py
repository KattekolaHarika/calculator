#!/usr/bin/env python3
"""
Simple safe calculator (CLI)

Run: python calculator.py
"""

import ast
import operator
import readline  # optional: nicer input editing on many systems

# Allowed binary operators mapping
ALLOWED_OPERATORS = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
    ast.Pow: operator.pow,
    ast.Mod: operator.mod,
    ast.FloorDiv: operator.floordiv,
}

ALLOWED_UNARY = {
    ast.UAdd: operator.pos,
    ast.USub: operator.neg,
}


def safe_eval(expr: str):
    """
    Safely evaluate arithmetic expressions by walking the AST and only allowing
    numeric literals, binary/unary ops, and parentheses.
    """
    node = ast.parse(expr, mode="eval")

    def _eval(n):
        if isinstance(n, ast.Expression):
            return _eval(n.body)
        if isinstance(n, ast.Constant):  # Python 3.8+
            if isinstance(n.value, (int, float)):
                return n.value
            raise ValueError("Only numeric constants are allowed")
        if isinstance(n, ast.Num):  # For older Python versions
            return n.n
        if isinstance(n, ast.BinOp):
            op_type = type(n.op)
            if op_type in ALLOWED_OPERATORS:
                left = _eval(n.left)
                right = _eval(n.right)
                return ALLOWED_OPERATORS[op_type](left, right)
            raise ValueError(f"Operator {op_type} not allowed")
        if isinstance(n, ast.UnaryOp):
            op_type = type(n.op)
            if op_type in ALLOWED_UNARY:
                operand = _eval(n.operand)
                return ALLOWED_UNARY[op_type](operand)
            raise ValueError("Unary operator not allowed")
        # Reject any other node types (calls, names, attributes, etc.)
        raise ValueError(f"Unsupported expression: {type(n)}")

    return _eval(node)


def repl():
    print("Simple Calculator — enter arithmetic expressions (or 'quit'/'exit')\n"
          "Allowed: + - * / ** % // and parentheses")
    while True:
        try:
            expr = input("calc> ").strip()
        except (EOFError, KeyboardInterrupt):
            print()
            break
        if not expr:
            continue
        if expr.lower() in ("quit", "exit"):
            break
        try:
            result = safe_eval(expr)
            print(result)
        except Exception as e:
            print("Error:", e)


if __name__ == "__main__":
    repl()