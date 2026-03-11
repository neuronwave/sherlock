# How The Sherlock Ports Work

## Overview

The Python and Ruby ports are both command-driven reconstructions of the original Commodore 64 investigation. They do not emulate the 6502 game at runtime. Instead, they model the investigation as an ordered list of story steps and run a small parser over that list.

At a high level, each port does five things:

1. Normalizes player input into a canonical command.
2. Looks at the current story step.
3. Checks whether the player has the items and flags needed for that step.
4. Advances the game state if the command matches.
5. Prints either story text, status text, or a gentle hint.

## Core Data Model

The heart of both ports is the `STEPS` array.

Each step describes one investigation beat:

- `location`: where Holmes is
- `objective`: the current goal shown to the player
- `commands`: the accepted canonical commands for that beat
- `response`: the text shown when the step succeeds
- `look`: the descriptive text shown by `LOOK`
- `advance_minutes`: how much time passes if the step is relative rather than fixed
- `absolute_time`: an exact story timestamp for major jumps
- `add_items` / `remove_items`: inventory mutations
- `add_flags`: booleans that record solved clues or completed milestones
- `require_items` / `require_flags`: prerequisites for the step

This means the story progression is explicit, inspectable, and easy to verify.

## Input Normalization

The parser is intentionally simple.

It uppercases input, strips punctuation, compresses whitespace, and applies a small alias table. That allows inputs like these to converge:

- `inspect` -> `LOOK`
- `go west` -> `WEST`
- `inventory` -> `INV`
- `pick up lamp` -> `TAKE LAMP`

After normalization, the engine compares the resulting command against the current step's `commands`.

## State Machine

The player state is stored in `GameState`.

It tracks:

- `step_index`: the current position in the story flow
- `time_minutes`: the current case time as minutes since Monday morning
- `inventory`: a set of carried items
- `flags`: a set of story milestones

When a step succeeds:

- the clock moves forward or jumps to a fixed story time
- items are added or removed
- flags are added
- `step_index` advances to the next step

Because progression is linear, the current step is always `STEPS[step_index]`.

## Command Handling

The main command handler follows this order:

1. Normalize the raw command.
2. Handle utility commands such as `HELP`, `INV`, `CASEBOOK`, and `QUIT`.
3. Load the current step.
4. Reject the command early if required items or flags are missing.
5. If the command matches the current step, apply the step and advance the story.
6. If the command is `LOOK`, show the step description and status.
7. Otherwise, return a hint based on the current objective.

That design keeps the parser small while still giving useful feedback.

## Time Handling

The case spans multiple days, so the ports use a shared minute-based clock.

- Relative steps use `advance_minutes`.
- Major transitions use `absolute_time`.
- `format_time()` converts the internal minute count into strings such as `Mon 08:10` or `Wed 17:55`.

This keeps the investigation chronology consistent across both ports and makes the self-tests deterministic.

## Python And Ruby Parity

The Ruby port mirrors the Python port almost one-to-one.

The main differences are language-level:

- Python uses a frozen `@dataclass` for `Step`; Ruby uses a keyword `Struct`.
- Python uses `set[str]`; Ruby uses `Set`.
- Python uses `argparse`; Ruby uses `OptionParser`.

The story data, parser rules, self-test behavior, and case progression are intentionally kept aligned.

## Self-Test

Each port includes a `--self-test` mode.

The self-test:

- creates a fresh `GameState`
- feeds the first accepted command from every step into the handler
- checks that every step returns text
- checks that the final `case_solved` flag is set

That gives a fast regression check whenever the flow data or parser logic changes.

## Reverse-Engineering Context

The original C64 image is not a simple BASIC listing.

From the local reverse-engineering work:

- the tape image loads at `$0801`
- the BASIC loader calls `SYS 2059`
- the machine-code bootstrap relocates and decompresses the game
- the unpacked runtime uses direct hardware and IRQ behavior

That made a source-level decompilation into idiomatic Python or Ruby much larger than a single pass. The current ports therefore reconstruct the investigation flow as a high-level state machine while preserving the original command-style feel.

## Visualization

The flow visualization is generated from exported step data rather than handwritten diagram text.

Files involved:

- [`generate_flow_data.py`](/Users/benhosken/Downloads/Sherlock_C64_EN/generate_flow_data.py): exports the current step list into browser-friendly JavaScript
- [`sherlock_flow_data.js`](/Users/benhosken/Downloads/Sherlock_C64_EN/sherlock_flow_data.js): generated flow data
- [`flow_visualization.html`](/Users/benhosken/Downloads/Sherlock_C64_EN/flow_visualization.html): interactive HTML/JS viewer

That keeps the documentation and visualization tied to the actual game flow.
