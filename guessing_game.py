"""Number Guessing Game.

The computer picks a secret number in a range based on the chosen difficulty.
You try to guess it within a limited number of attempts, getting "higher" or
"lower" hints along the way.
"""

import random

# Each difficulty maps to (upper bound of range, number of allowed attempts).
DIFFICULTIES = {
    "1": ("Easy", 50, 10),
    "2": ("Medium", 100, 7),
    "3": ("Hard", 200, 8),
}


def choose_difficulty() -> tuple[str, int, int]:
    """Ask the player to pick a difficulty and return its settings."""
    print("\nChoose a difficulty:")
    for key, (name, high, attempts) in DIFFICULTIES.items():
        print(f"  {key}) {name:8} - guess 1 to {high} in {attempts} tries")

    while True:
        choice = input("Enter 1, 2, or 3: ").strip()
        if choice in DIFFICULTIES:
            return DIFFICULTIES[choice]
        print("Invalid choice. Please enter 1, 2, or 3.")


def get_guess(low: int, high: int) -> int:
    """Read a valid integer guess within [low, high] from the player."""
    while True:
        raw = input(f"Your guess ({low}-{high}): ").strip()
        if not raw.lstrip("-").isdigit():
            print("That's not a whole number. Try again.")
            continue
        guess = int(raw)
        if low <= guess <= high:
            return guess
        print(f"Out of range. Pick a number between {low} and {high}.")


def play_round() -> None:
    """Play a single round of the game."""
    name, high, max_attempts = choose_difficulty()
    secret = random.randint(1, high)
    print(f"\n{name} mode: I'm thinking of a number between 1 and {high}.")
    print(f"You have {max_attempts} attempts. Good luck!\n")

    for attempt in range(1, max_attempts + 1):
        remaining = max_attempts - attempt + 1
        print(f"Attempt {attempt} of {max_attempts} ({remaining} left)")
        guess = get_guess(1, high)

        if guess == secret:
            print(f"\nCorrect! You got it in {attempt} "
                  f"attempt{'s' if attempt != 1 else ''}.")
            return
        if guess < secret:
            print("Higher!\n")
        else:
            print("Lower!\n")

    print(f"\nOut of attempts. The number was {secret}.")


def main() -> None:
    """Run the game with a play-again loop."""
    print("=" * 40)
    print("       NUMBER GUESSING GAME")
    print("=" * 40)

    while True:
        play_round()
        again = input("\nPlay again? (y/n): ").strip().lower()
        if again not in ("y", "yes"):
            print("Thanks for playing!")
            break


if __name__ == "__main__":
    main()
