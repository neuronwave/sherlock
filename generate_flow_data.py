#!/usr/bin/env python3
from __future__ import annotations

import json
from pathlib import Path

from sherlock_port import STEPS


def main() -> None:
    steps = []
    for index, step in enumerate(STEPS, start=1):
        steps.append(
            {
                "id": index,
                "location": step.location,
                "objective": step.objective,
                "commands": list(step.commands),
                "response": step.response,
                "look": step.look,
                "advance_minutes": step.advance_minutes,
                "absolute_time": step.absolute_time,
                "add_items": list(step.add_items),
                "remove_items": list(step.remove_items),
                "add_flags": list(step.add_flags),
                "require_items": list(step.require_items),
                "require_flags": list(step.require_flags),
            }
        )

    payload = {
        "title": "Sherlock Holmes Case Flow",
        "step_count": len(steps),
        "steps": steps,
    }
    output = "window.SHERLOCK_FLOW_DATA = " + json.dumps(payload, indent=2) + ";\n"
    Path("sherlock_flow_data.js").write_text(output, encoding="utf-8")


if __name__ == "__main__":
    main()
