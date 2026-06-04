# Number Guessing Game

A number guessing game available two ways: a **command-line version** in Python
and a **browser version** in plain HTML/CSS/JavaScript. The computer picks a
secret number and you try to guess it within a limited number of attempts,
guided by "higher" / "lower" hints.

**Play it live:** https://prem-maradiya.github.io/number-guessing-game/

## Features

- Three difficulty levels with different ranges and attempt limits
- Input validation (rejects non-numbers and out-of-range guesses)
- "Higher" / "lower" hints after each guess
- Attempt counter so you always know how many tries remain
- Play-again loop

## Difficulty levels

| Level  | Range     | Attempts |
|--------|-----------|----------|
| Easy   | 1 – 50    | 10       |
| Medium | 1 – 100   | 7        |
| Hard   | 1 – 200   | 8        |

## How to run

**Browser version** — just open the live link above, or open `index.html`
locally in any web browser. No installation needed.

**Command-line version** — needs Python 3.9 or newer:

```bash
python guessing_game.py
```

## How to play

1. Pick a difficulty.
2. Enter a guess within the shown range.
3. Use the "higher" / "lower" hints to narrow it down.
4. Guess the number before you run out of attempts.

## What I practiced building this

- Functions and breaking a program into small, single-purpose pieces
- Loops and conditional logic
- Validating and handling user input safely
- The `random` module
- A browser UI with HTML, CSS, and DOM manipulation in JavaScript
- Managing game state and handling events on the front end
