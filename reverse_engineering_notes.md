# Reverse Engineering Notes

## What the C64 image contains

- `SHERLOCK.T64` is a single-entry Commodore 64 tape image.
- The entry loads at `$0801`.
- The BASIC stub is a `SYS 2059`, so the real game starts in machine code at `$080B`.

## What the startup code does

- The first-stage loader copies a bootstrap block into `$00FA-$01F9`.
- That bootstrap relocates and decompresses the rest of the program.
- After unpacking, the runtime installs an IRQ handler around `$C3D5`.
- The unpacked program uses direct screen and CIA/VIC hardware access rather than a simple KERNAL text loop.

## Why this is not a direct source-level decompilation yet

- The game text is not stored as plain PETSCII strings in the packed image.
- The runtime appears to use a custom loader or data format after the bootstrap phase.
- A naive 6502 emulator mis-executes the unpacker because the game uses undocumented opcodes.
- A fuller 6502 core gets much further, but the remaining loader and IRQ path still need a more complete C64 environment to produce a clean high-level decompilation.

## What the Python port does

- Reconstructs the original investigation as a command-driven CLI adventure.
- Preserves the major timed case beats, disguises, evidence chain, and conclusion.
- Uses the reverse-engineering findings above plus the original game's documented investigation flow to rebuild a playable version now.

## Files added

- [`sherlock_port.py`](/Users/benhosken/Downloads/Sherlock_C64_EN/sherlock_port.py): playable Python reconstruction.
- [`README.md`](/Users/benhosken/Downloads/Sherlock_C64_EN/README.md): quick start.
