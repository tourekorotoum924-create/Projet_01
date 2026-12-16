"""
Vérifie par le calcul les affirmations numériques du cours d'arithmétique (exemples, corrigés, quiz).
Fonctions pures : aucune base de données nécessaire.
"""

from math import gcd, isqrt, lcm


def is_prime(n: int) -> bool:
    return n >= 2 and all(n % d for d in range(2, isqrt(n) + 1))


def factorize(n: int) -> dict[int, int]:
    result: dict[int, int] = {}
    p = 2
    while p * p <= n:
        while n % p == 0:
            result[p] = result.get(p, 0) + 1
            n //= p
        p += 1
    if n > 1:
        result[n] = result.get(n, 0) + 1
    return result


def divisors_count(n: int) -> int:
    total = 1
    for exponent in factorize(n).values():
        total *= exponent + 1
    return total


def to_base(n: int, base: int) -> str:
    digits = "0123456789ABCDEF"
    out = ""
    while n:
        n, r = divmod(n, base)
        out = digits[r] + out
    return out or "0"


def solutions(a: int, b: int, c: int, limit: int) -> set[tuple[int, int]]:
    return {(x, y) for x in range(-limit, limit + 1) for y in range(-limit, limit + 1) if a * x + b * y == c}


def param(x0: int, y0: int, dx: int, dy: int, limit: int) -> set[tuple[int, int]]:
    pts = {(x0 + dx * k, y0 + dy * k) for k in range(-500, 501)}
    return {(x, y) for x, y in pts if abs(x) <= limit and abs(y) <= limit}


def isbn_key(digits9: list[int]) -> int:
    s = sum((10 - i) * d for i, d in enumerate(digits9))
    return (-s) % 11


# ----------------------------------------------------------------------------- chapitre 1

def test_chapitre1_divisibilite():
    assert {n for n in range(-100, 101) if n != -3 and (2 * n + 11) % (n + 3) == 0} == {-8, -4, -2, 2}
    assert {n for n in range(-100, 101) if n != 1 and (n * n + 3) % (n - 1) == 0} == {-3, -1, 0, 2, 3, 5}
    assert {n for n in range(500) if (n * n + 5) % (n + 2) == 0} == {1, 7}
    assert next(n for n in range(100) if n % 2 == 1 and n % 3 == 2 and n % 4 == 3) == 11
    assert divmod(1234, 56) == (22, 2)
    assert 17 * 12 + 16 == 220 and 220 % 17 == 16
    assert divmod(-23, 5) == (-5, 2)
    assert 5 * (-5) + 2 == -23


def test_chapitre1_restes_et_carres():
    for n in range(-100, 101):
        assert n * n % 4 in (0, 1)
        assert n * n % 3 in (0, 1)
        assert (n * n + 1) % 3 != 0
        assert n * (n + 1) * (n + 2) % 3 == 0
    assert not any((m * m) % 4 == 3 for m in range(200))


# ----------------------------------------------------------------------------- chapitre 2

def test_chapitre2_pgcd_ppcm():
    assert gcd(252, 198) == 18 and lcm(252, 198) == 2772 and 252 * 11 == 2772
    assert gcd(1071, 462) == 21 and lcm(1071, 462) == 23562
    assert (252 // 18) * (198 // 18) == 154
    assert gcd(84, 126) == 42 and lcm(84, 126) == 252
    assert lcm(12, 18) == 36
    assert {(a, 150 - a) for a in range(76) if gcd(a, 150 - a) == 15} == {(15, 135), (45, 105)}
    assert {(a, b) for a in range(1, 501) for b in range(a, 501) if lcm(a, b) - gcd(a, b) == 21} == {
        (1, 22), (2, 11), (3, 24), (7, 28), (21, 42)
    }
    assert {(a, b) for a in range(1, 201) for b in range(a, 201) if gcd(a, b) == 6 and lcm(a, b) == 180} == {
        (6, 180), (12, 90), (18, 60), (30, 36)
    }


def test_chapitre2_identites():
    for n in range(1, 300):
        assert gcd(n, n + 1) == 1
        assert gcd(n, n + 2) == (2 if n % 2 == 0 else 1)
        assert gcd(2 * n + 1, n) == 1
    for n in range(1000):
        assert gcd(21 * n + 4, 14 * n + 3) == 1
        assert 3 * (14 * n + 3) - 2 * (21 * n + 4) == 1


# ----------------------------------------------------------------------------- chapitre 3

def test_chapitre3_bezout():
    assert 4 * 252 - 5 * 198 == 18
    assert 35 * (-1) + 12 * 3 == 1
    assert 17 * (-2) + 5 * 7 == 1
    assert 7 * 1 + 3 * (-2) == 1
    assert 7 * 2 + 3 * 1 != 1 and 252 * 5 - 198 * 4 != 18 and 252 * 3 - 198 * 4 != 18 and 252 * 4 + 198 * 5 != 18
    for n in range(-500, 501):
        assert gcd(3 * n + 2, 5 * n + 3) == 1
        assert gcd(n, 2 * n + 1) == 1


def test_chapitre3_gauss():
    for a in range(1, 41):
        for b in range(1, 41):
            if gcd(a, b) == 1:
                assert gcd(a + b, a - b) in (1, 2)
                assert gcd(a + b, a * b) == 1
    for (a, b) in [(7, 3), (5, 8), (12, 35), (9, 14)]:
        found = {(x, y) for x in range(-100, 101) for y in range(-100, 101) if a * x == b * y}
        assert found == {(b * k, a * k) for k in range(-100, 101) if abs(b * k) <= 100 and abs(a * k) <= 100}
    assert all(n % 15 == 0 for n in range(1, 500) if n % 3 == 0 and n % 5 == 0)


# ----------------------------------------------------------------------------- chapitre 4

def test_chapitre4_premiers():
    assert all(is_prime(p) for p in (97, 131, 211))
    assert not any(is_prime(n) for n in (91, 87, 93)) and 91 == 7 * 13 and 87 == 3 * 29 and 93 == 3 * 31
    assert 97 == 7 * 13 + 6 and isqrt(211) == 14
    assert [p for p in range(2, 10000) if is_prime(p) and is_prime(p + 2) and is_prime(p + 4)] == [3]
    assert [n for n in range(2000) if n * n - 1 >= 2 and is_prime(n * n - 1)] == [2]
    assert [n for n in range(300) if is_prime(n ** 4 + 4)] == [1]
    assert all(p % 6 in (1, 5) for p in range(5, 10000) if is_prime(p))
    for n in range(-50, 51):
        assert n ** 4 + 4 == (n * n + 2 * n + 2) * (n * n - 2 * n + 2)


def test_chapitre4_decompositions():
    assert factorize(1260) == {2: 2, 3: 2, 5: 1, 7: 1} and divisors_count(1260) == 36
    assert factorize(360) == {2: 3, 3: 2, 5: 1} and divisors_count(360) == 24
    assert factorize(5400) == {2: 3, 3: 3, 5: 2} and divisors_count(5400) == 48
    assert factorize(2024) == {2: 3, 11: 1, 23: 1} and divisors_count(2024) == 16
    assert divisors_count(2024) == len([d for d in range(1, 2025) if 2024 % d == 0])
    assert 1260 * 35 == 210 ** 2 and 2 ** 4 * 3 * 5 == 240
    assert gcd(360, 84) == 12 and lcm(360, 84) == 2520


# ----------------------------------------------------------------------------- chapitre 5

def test_chapitre5_restes():
    assert pow(7, 2024, 10) == 1 and pow(2, 2024, 7) == 4 and pow(13, 2025, 5) == 3
    assert pow(3, 2026, 10) == 9 and pow(3, 100, 7) == 4 and pow(2, 10, 11) == 1 and pow(2, 100, 7) == 2
    assert 1234567 % 9 == 1 and 7128 % 9 == 0 and 7128 == 9 * 792
    assert 2023 % 10 == 3 and (17 - (-4)) % 7 == 0
    assert 2 * 3 % 6 == 2 * 6 % 6 and 3 % 6 != 6 % 6


def test_chapitre5_equations_et_demonstrations():
    assert [x for x in range(7) if 5 * x % 7 == 3] == [2]
    assert [x for x in range(8) if 3 * x % 8 == 5] == [7]
    assert {x for x in range(15) if x % 3 == 2 and x % 5 == 3} == {8}
    for n in range(-50, 51):
        assert (n ** 5 - n) % 5 == 0
    for n in range(61):
        assert (3 ** (2 * n + 1) + 2 ** (n + 2)) % 7 == 0
        assert (2 ** (3 * n + 2) + 3) % 7 == 0
    assert all(n * n % 8 == 1 for n in range(1, 200, 2))


# ----------------------------------------------------------------------------- chapitre 6

def test_chapitre6_solutions_generales():
    limit = 200
    assert solutions(7, 3, 5, limit) == param(5, -10, 3, -7, limit)
    assert solutions(252, 198, 36, limit) == param(8, -10, 11, -14, limit)
    assert solutions(5, 3, 11, limit) == param(1, 2, 3, -5, limit)
    assert solutions(8, 12, 20, limit) == param(1, 1, 3, -2, limit)
    assert solutions(7, 4, 1, limit) == param(-1, 2, 4, -7, limit)
    assert solutions(13, 8, 100, limit) == param(4, 6, 8, -13, limit)
    assert solutions(17, -5, 3, limit) == param(4, 13, 5, 17, limit)
    assert solutions(3, 7, 40, limit) == param(11, 1, 7, -3, limit)


def test_chapitre6_cas_particuliers():
    assert {(x, y) for x in range(41) for y in range(41) if 3 * x + 7 * y == 40} == {(4, 4), (11, 1)}
    assert {(x, y) for x in range(101) for y in range(101) if 13 * x + 8 * y == 100} == {(4, 6)}
    assert {(x, y) for x in range(24) for y in range(24) if 5 * x + 2 * y == 23} == {(1, 9), (3, 4)}
    assert solutions(9, 6, 4, 60) == set() and solutions(6, 9, 100, 60) == set() and solutions(6, 4, 5, 60) == set()
    assert (1, 11) in solutions(6, 9, 105, 60)
    payable = lambda n: any((n - 5 * y) >= 0 and (n - 5 * y) % 3 == 0 for y in range(n // 5 + 1))
    assert max(n for n in range(100) if not payable(n)) == 7 and all(payable(n) for n in range(8, 100))
    assert gcd(6, 4) == 2 and 5 % 2 == 1 and gcd(9, 6) == 3 and 100 % 3 == 1 and 105 % 3 == 0 and gcd(14, 11) == 1


# ----------------------------------------------------------------------------- chapitre 7

def test_chapitre7_bases():
    assert to_base(45, 2) == "101101" and int("2013", 5) == 258 and int("A3F", 16) == 2623
    assert to_base(200, 3) == "21102" and to_base(1000, 5) == "13000"
    assert 0b1011 + 0b110 == 0b10001 and int("11010110", 2) == int("D6", 16) == 214 and int("1101", 2) == 13
    assert [int(c, 2) for c in ("101011", "110101", "100111")] != [45, 45, 45]
    assert (int("101011", 2), int("110101", 2), int("100111", 2)) == (43, 53, 39)
    assert [b for b in range(6, 60) if 3 * (b + 4) == 5 * b] == [6] and 3 * int("14", 6) == int("50", 6) == 30
    assert [b for b in range(7, 60) if (3 * b + 5) + (2 * b + 4) == 6 * b + 2] == [7]
    assert int("35", 7) + int("24", 7) == int("62", 7) == 44
    assert [10 * a + b for a in range(1, 10) for b in range(7) if 10 * a + b == 7 * b + a] == [23, 46]
    assert int("32", 7) == 23 and int("64", 7) == 46
    assert len(to_base(2 ** 10, 2)) == 11
    assert all(to_base(2 ** n - 1, 2) == "1" * n for n in range(1, 40))


# ----------------------------------------------------------------------------- chapitre 8

def test_chapitre8_isbn():
    assert isbn_key([0, 3, 0, 6, 4, 0, 6, 1, 5]) == 2
    assert sum((10 - i) * d for i, d in enumerate([0, 3, 0, 6, 4, 0, 6, 1, 5])) == 130 and 130 % 11 == 9
    assert isbn_key([0, 2, 0, 1, 0, 3, 8, 0, 1]) == 3
    assert sum((10 - i) * d for i, d in enumerate([0, 2, 0, 1, 0, 3, 8, 0, 1])) == 74 and 74 % 11 == 8

    code = [0, 3, 0, 6, 4, 0, 6, 1, 5, 2]
    weighted = lambda c: sum((10 - i) * d for i, d in enumerate(c))
    assert weighted(code) % 11 == 0
    # Toute erreur sur un chiffre est détectée
    for position in range(10):
        for digit in range(11 if position == 9 else 10):
            if digit != code[position]:
                changed = code[:position] + [digit] + code[position + 1:]
                assert weighted(changed) % 11 != 0
    # Tout échange de deux chiffres voisins différents est détecté
    for position in range(9):
        if code[position] != code[position + 1]:
            swapped = code[:]
            swapped[position], swapped[position + 1] = swapped[position + 1], swapped[position]
            assert weighted(swapped) % 11 != 0


def test_chapitre8_fiche_et_examen():
    for n in range(-100, 101):
        assert (n ** 3 - n) % 6 == 0
        assert gcd(2 * n + 3, n + 1) == 1
    window = {(x, y) for x in range(-60, 61) for y in range(-60, 61) if (x - 3) * (y - 2) == 7}
    assert window == {(4, 9), (10, 3), (2, -5), (-4, 1)}
    assert all(x * y - 2 * x - 3 * y == 1 for x, y in window)
    # Examen final
    assert pow(2, 100, 7) == 2 and gcd(1071, 462) == 21 and pow(3, 2026, 10) == 9
    assert solutions(12, 18, 30, 150) == param(1, 1, 3, -2, 150)
    assert 12 * (1 + 2) + 18 * (1 - 3) != 30 and 12 * 5 + 18 * (-5) != 30
    assert all(not (n % 3 == 2 and n % 5 == 3) for n in (5, 6, 11)) and 8 % 3 == 2 and 8 % 5 == 3
    for p in (2, 3, 5, 7, 11, 13):
        for a in range(1, 60):
            for b in range(1, 60):
                if a * b % p == 0:
                    assert a % p == 0 or b % p == 0
