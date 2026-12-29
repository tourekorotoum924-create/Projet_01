"""Réponses numériques des quiz : lecture sûre de ce que tape l'élève, puis comparaison.

Écritures acceptées : 18, -3, 0,75 (virgule), 1 000 (espace des milliers), 2/3, √2, 2√3, sqrt(2),
3π/4, pi, e, ln 5, ln(5), exp(2), 2^10, 5², (1+√5)/2. Rien n'est exécuté : l'expression est
analysée par `ast`, et seuls les nombres, les quatre opérations, la puissance et quelques fonctions
sont acceptés.

Même règle que les exercices guidés : une réponse entière doit être exacte ; sinon un écart
de 0,2 % est toléré (5e-4 près de zéro).
"""

import ast
import math
import operator
import re

_FUNCTIONS = {"sqrt": math.sqrt, "ln": math.log, "log": math.log, "exp": math.exp}
_CONSTANTS = {"pi": math.pi, "e": math.e}
_BINARY = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
    ast.Pow: operator.pow,
}
_MAX_LENGTH = 60


class UnreadableAnswer(ValueError):
    pass


def _normalize(text: str) -> str:
    s = text.strip()
    s = re.sub(r"[−–]", "-", s)
    s = re.sub(r"[×·∙⋅]", "*", s)
    s = s.replace("÷", "/").replace("²", "^2").replace("³", "^3")
    s = s.replace("π", " pi ").replace("√", " sqrt ")
    # Espace des milliers, puis virgule décimale : « 1 000,5 » -> 1000.5
    s = re.sub(r"(\d)[ \u00a0\u202f](?=\d{3}(?!\d))", r"\1", s)
    s = re.sub(r"(\d)\s*,\s*(\d)", r"\1.\2", s)
    s = s.lower().replace("racine", "sqrt").replace("^", "**")
    # Fonction sans parenthèses : « sqrt 2 », « ln 5 » -> sqrt(2), ln(5)
    s = re.sub(r"\b(sqrt|ln|log|exp)\s*(\d+(?:\.\d+)?|pi|e)\b", r"\1(\2)", s)
    # Multiplication implicite : 2pi, 2sqrt(3), 3(1+x), )( , pi e
    s = re.sub(r"(\d|\))\s*(?=[a-z(])", r"\1*", s)
    s = re.sub(r"\b(pi|e)\b\s*(?=[a-z(\d])", r"\1*", s)
    return s.strip()


def _eval(node: ast.AST) -> float:
    if isinstance(node, ast.Expression):
        return _eval(node.body)
    if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
        return float(node.value)
    if isinstance(node, ast.Name) and node.id in _CONSTANTS:
        return _CONSTANTS[node.id]
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.USub, ast.UAdd)):
        value = _eval(node.operand)
        return -value if isinstance(node.op, ast.USub) else value
    if isinstance(node, ast.BinOp) and type(node.op) in _BINARY:
        left, right = _eval(node.left), _eval(node.right)
        if isinstance(node.op, ast.Pow) and (abs(right) > 100 or abs(left) > 1e6):
            raise UnreadableAnswer("puissance trop grande")
        return _BINARY[type(node.op)](left, right)
    if (
        isinstance(node, ast.Call)
        and isinstance(node.func, ast.Name)
        and node.func.id in _FUNCTIONS
        and len(node.args) == 1
        and not node.keywords
    ):
        return _FUNCTIONS[node.func.id](_eval(node.args[0]))
    raise UnreadableAnswer("écriture non reconnue")


def read_number(text: str) -> float:
    """Valeur de ce que l'élève a tapé ; UnreadableAnswer si ce n'est pas un nombre lisible."""
    if not text or len(text) > _MAX_LENGTH:
        raise UnreadableAnswer("réponse vide ou trop longue")
    try:
        tree = ast.parse(_normalize(text), mode="eval")
        value = _eval(tree)
    except (SyntaxError, ValueError, ZeroDivisionError, OverflowError, TypeError) as exc:
        raise UnreadableAnswer(str(exc)) from None
    if not math.isfinite(value):
        raise UnreadableAnswer("valeur infinie")
    return value


def same_number(answer: str, expected: str) -> bool:
    """La réponse de l'élève vaut-elle la réponse attendue ? (illisible : faux)"""
    try:
        got, want = read_number(answer), read_number(expected)
    except UnreadableAnswer:
        return False
    if float(want).is_integer():
        return abs(got - want) <= 1e-9 * max(1.0, abs(want))
    return abs(got - want) <= max(2e-3 * abs(want), 5e-4)
