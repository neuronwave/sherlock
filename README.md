# Sherlock Holmes Python Port

This directory now includes a playable Python reconstruction of the Commodore 64 release of `Sherlock`.

Run it with:

```bash
python3 sherlock_port.py
```

The Ruby version is:

```bash
ruby sherlock_port.rb
```

Architecture notes are in:

```bash
open how_it_works.md
```

The HTML/JS step-flow viewer is:

```bash
open flow_visualization.html
```

Run the built-in verification with:

```bash
python3 sherlock_port.py --self-test
ruby sherlock_port.rb --self-test
python3 generate_flow_data.py
```

Notes:

- The original C64 program is a packed machine-language binary inside `SHERLOCK.T64`.
- The new Python version preserves the investigation flow, timed beats, disguises, evidence chain, and parser-style command input.
- The Ruby version mirrors the Python reconstruction so either runtime can be used.
- This is a reconstruction rather than a byte-for-byte source decompilation. See [`reverse_engineering_notes.md`](/Users/benhosken/Downloads/Sherlock_C64_EN/reverse_engineering_notes.md) for the reverse-engineering details and the remaining gaps.
