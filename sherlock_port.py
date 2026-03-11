#!/usr/bin/env python3
from __future__ import annotations

import argparse
import re
import sys
from dataclasses import dataclass, field


START_OF_CASE = 8 * 60
DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri"]


def normalize_command(text: str) -> str:
    text = text.upper().strip()
    text = text.replace(".", " ")
    text = text.replace(",", " ")
    text = text.replace("-", " ")
    text = re.sub(r"[^A-Z0-9' ]+", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    exact_replacements = {
        "EXAMINE": "LOOK",
        "INSPECT": "LOOK",
        "SAY HELLO TO WATSON": "HELLO WATSON",
        "HELLO, WATSON": "HELLO WATSON",
        "TELL WATSON GO TO SCOTLAND YARD": "WATSON GO TO SCOTLAND YARD",
        "WAIT UNTIL 1030": "WAIT UNTIL 10 30",
        "WAIT UNTIL 230": "WAIT UNTIL 2 30",
        "WAIT UNTIL 530": "WAIT UNTIL 5 30",
        "WAIT UNTIL 330": "WAIT UNTIL 3 30",
        "GO WEST": "WEST",
        "GO EAST": "EAST",
        "GO NORTH": "NORTH",
        "GO SOUTH": "SOUTH",
        "W": "WEST",
        "E": "EAST",
        "N": "NORTH",
        "S": "SOUTH",
        "INVENTORY": "INV",
    }
    if text in exact_replacements:
        return exact_replacements[text]
    prefix_replacements = {
        "GET ": "TAKE ",
        "PICK UP ": "TAKE ",
        "PUT ON ": "WEAR ",
    }
    for source, target in prefix_replacements.items():
        if text.startswith(source):
            return target + text[len(source):]
    return text


def parse_time_spec(spec: str) -> int:
    match = re.fullmatch(r"(MON|TUE|WED|THU)\s+(\d{1,2})[: ](\d{2})", spec.upper())
    if not match:
        raise ValueError(f"Bad time spec: {spec}")
    day_name, hour, minute = match.groups()
    day_index = DAY_NAMES.index(day_name.title())
    return day_index * 24 * 60 + int(hour) * 60 + int(minute)


def format_time(minutes_since_monday: int) -> str:
    day_index = minutes_since_monday // (24 * 60)
    day_minutes = minutes_since_monday % (24 * 60)
    hour = day_minutes // 60
    minute = day_minutes % 60
    return f"{DAY_NAMES[day_index]} {hour:02d}:{minute:02d}"


@dataclass(frozen=True)
class Step:
    location: str
    objective: str
    commands: tuple[str, ...]
    response: str
    look: str
    advance_minutes: int = 5
    absolute_time: str | None = None
    add_items: tuple[str, ...] = ()
    remove_items: tuple[str, ...] = ()
    add_flags: tuple[str, ...] = ()
    require_items: tuple[str, ...] = ()
    require_flags: tuple[str, ...] = ()


STEPS: list[Step] = [
    Step(
        location="221B Baker Street",
        objective="Step into the corridor and collect your disguises before the case begins.",
        commands=("OPEN DOOR",),
        response="Mrs. Hudson lets you out. The cold morning air carries the promise of trouble.",
        look="Your rooms are ready for action. The hallway door is shut, Watson is nearby, and your disguises are still packed away.",
        advance_minutes=2,
    ),
    Step(
        location="221B Baker Street",
        objective="Take the disguises. You will need them later.",
        commands=("TAKE DISGUISES",),
        response="You collect the disguises and stow them for later use.",
        look="A neat bundle of theatrical disguises rests where you left it.",
        add_items=("disguises",),
        advance_minutes=1,
    ),
    Step(
        location="221B Baker Street",
        objective="Wear the disguises long enough to establish the habit that the original game expects.",
        commands=("WEAR DISGUISES",),
        response="You don the disguises briefly, making sure everything fits, then keep them close at hand.",
        look="A cracked mirror gives back a suspicious stranger. The disguise kit is serviceable.",
        add_flags=("tested_disguises",),
        advance_minutes=1,
        require_items=("disguises",),
    ),
    Step(
        location="221B Baker Street",
        objective="Speak to Watson to settle the room before the news arrives.",
        commands=("HELLO WATSON",),
        response="Watson greets you warmly and settles in for another morning in Baker Street.",
        look="Watson waits with that familiar mixture of patience and concern.",
        advance_minutes=2,
    ),
    Step(
        location="221B Baker Street",
        objective="Wait for the first report of the Leatherhead murders.",
        commands=("WAIT", "WAIT UNTIL 08 10"),
        response="The calm breaks. News reaches Baker Street of two murders in Leatherhead, and Scotland Yard wants you involved.",
        look="The silence feels temporary. London is about to send you work.",
        absolute_time="Mon 08:10",
        add_flags=("murders_reported",),
    ),
    Step(
        location="221B Baker Street",
        objective="Take the lamp. It becomes important in the crime scene search.",
        commands=("TAKE LAMP",),
        response="You pocket the lamp. A good detective never trusts daylight to last.",
        look="The lamp sits ready on the table.",
        add_items=("lamp",),
        advance_minutes=1,
        require_flags=("murders_reported",),
    ),
    Step(
        location="221B Baker Street",
        objective="Send Watson to Scotland Yard so the investigation can branch correctly.",
        commands=("WATSON GO TO SCOTLAND YARD",),
        response="Watson leaves at once for Scotland Yard, happy to be useful.",
        look="Watson waits for instruction.",
        add_flags=("watson_dispatched",),
        advance_minutes=3,
    ),
    Step(
        location="Baker Street",
        objective="Leave Baker Street and head toward Kings Cross Road.",
        commands=("WEST",),
        response="You head west through Baker Street traffic.",
        look="Baker Street stretches away between hansoms and pedestrians.",
        advance_minutes=3,
    ),
    Step(
        location="Marylebone Road",
        objective="Move south to find faster transport.",
        commands=("SOUTH",),
        response="You turn south and watch for a cab.",
        look="Road noise swells around you. A cab would save time.",
        advance_minutes=3,
    ),
    Step(
        location="Marylebone Road",
        objective="Hail a cab.",
        commands=("HAIL CAB",),
        response="A hansom pulls over. The driver waits for your destination.",
        look="A cab is within earshot if you call quickly.",
        advance_minutes=1,
    ),
    Step(
        location="Cab",
        objective="Tell the driver to take you to Kings Cross Road.",
        commands=("KINGS CROSS ROAD", "GO TO KINGS CROSS ROAD", "CAB TO KINGS CROSS ROAD"),
        response="The driver cracks the reins and takes you toward Kings Cross Road.",
        look="The cab rocks over London cobbles while you think through the case.",
        advance_minutes=8,
    ),
    Step(
        location="Kings Cross Road",
        objective="Walk west toward the station side of the route.",
        commands=("WEST",),
        response="You head west, closing on the route out toward Leatherhead.",
        look="You stand near the station approaches and the morning crowd thickens.",
        advance_minutes=2,
    ),
    Step(
        location="Station Approach",
        objective="Go north and board the train to Leatherhead.",
        commands=("NORTH",),
        response="You reach the platform in time to join Lestrade and Inspector Straker.",
        look="Steam and chatter fill the station. The Leatherhead train waits.",
        advance_minutes=3,
    ),
    Step(
        location="Train to Leatherhead",
        objective="Take the train to the crime scene.",
        commands=("ENTER TRAIN", "BOARD TRAIN", "TRAIN"),
        response="You board the train with Lestrade and Straker. The countryside opens as you plan your questions.",
        look="The train to Leatherhead is ready to depart.",
        absolute_time="Mon 09:00",
        add_flags=("at_leatherhead",),
    ),
    Step(
        location="Brown House",
        objective="Examine the first victim's body.",
        commands=("LOOK BODY", "LOOK CORPSE"),
        response="Mrs. Brown is dead. The body and the room suggest fear, not calm.",
        look="Brown House is tense and disordered. Mrs. Brown's body dominates the room.",
        advance_minutes=5,
    ),
    Step(
        location="Brown House",
        objective="Read the note found near the body.",
        commands=("READ NOTE",),
        response="The note feels pointed rather than private. Someone wanted it found.",
        look="A note near the victim looks too convenient to ignore.",
        add_flags=("read_brown_note",),
        advance_minutes=4,
    ),
    Step(
        location="Brown House",
        objective="Inspect the bridge outside for a route in or out.",
        commands=("LOOK BRIDGE", "LOOK AT BRIDGE"),
        response="The bridge confirms the murderer had a practical approach to the house.",
        look="The bridge offers the obvious route for a careful intruder.",
        add_flags=("checked_bridge",),
        advance_minutes=4,
    ),
    Step(
        location="Brown House",
        objective="Question Daphne Brown.",
        commands=("ASK DAPHNE", "QUESTION DAPHNE"),
        response="Daphne gives you useful impressions, but grief and confusion cloud them.",
        look="Daphne is shaken, but she can still be questioned.",
        advance_minutes=6,
    ),
    Step(
        location="Brown House",
        objective="Question Basil Brown.",
        commands=("ASK BASIL", "QUESTION BASIL"),
        response="Basil is defensive. He is more worried about suspicion than sorrow.",
        look="Basil Brown watches every reaction in the room.",
        add_flags=("basil_interviewed",),
        advance_minutes=6,
    ),
    Step(
        location="Brown House Bedroom",
        objective="Search the bedroom and collect the bankbook.",
        commands=("TAKE BANKBOOK", "LOOK BEDROOM"),
        response="A bankbook gives you a firmer lead than anyone's story so far.",
        look="The bedroom yields the sort of clue people forget to hide.",
        add_items=("bankbook",),
        advance_minutes=5,
    ),
    Step(
        location="Brown House Bedroom",
        objective="Read the bankbook to connect money with motive.",
        commands=("READ BANKBOOK",),
        response="The entries deepen the question of debt, leverage, and who knew what.",
        look="The bankbook is worth reading carefully.",
        add_flags=("read_bankbook",),
        advance_minutes=4,
        require_items=("bankbook",),
    ),
    Step(
        location="Brown House",
        objective="Question the cook.",
        commands=("QUESTION COOK", "ASK COOK"),
        response="The cook fills in household routine and confirms what was ordinary before the murder.",
        look="The servants know more about timing than they first admit.",
        advance_minutes=5,
    ),
    Step(
        location="Brown House",
        objective="Question the gardener.",
        commands=("QUESTION GARDENER", "ASK GARDENER"),
        response="The gardener's account helps establish movements outside the house.",
        look="The gardener is reluctant, but not silent.",
        add_flags=("brown_house_complete",),
        advance_minutes=5,
    ),
    Step(
        location="Mrs. Jones's House",
        objective="Inspect Mrs. Jones's body.",
        commands=("LOOK BODY", "LOOK CORPSE"),
        response="Mrs. Jones died differently. The pattern is broader than a single domestic quarrel.",
        look="The second crime scene has a different emotional temperature, but the same deliberate touch.",
        absolute_time="Mon 10:30",
    ),
    Step(
        location="Mrs. Jones's House",
        objective="Search for the hidden room.",
        commands=("LOOK SECRET ROOM", "SEARCH SECRET ROOM"),
        response="A concealed space changes the scale of the affair. This was organized.",
        look="There is just enough irregularity in the walls and furniture to betray a secret.",
        add_flags=("secret_room_found",),
        advance_minutes=6,
    ),
    Step(
        location="Mrs. Jones's House",
        objective="Examine the folded clothes and realize their importance.",
        commands=("LOOK CLOTHES",),
        response="The clothes matter. You decide Watson should take custody of them.",
        look="A small pile of clothing has the quiet weight of evidence.",
        add_flags=("clothes_found",),
        advance_minutes=4,
    ),
    Step(
        location="Mrs. Jones's House",
        objective="Send Watson for the clothes.",
        commands=("WATSON GET CLOTHES",),
        response="Watson takes the clothes for safekeeping.",
        look="The clothes should not remain here unguarded.",
        add_flags=("watson_has_clothes",),
        advance_minutes=2,
        require_flags=("clothes_found",),
    ),
    Step(
        location="Leatherhead",
        objective="Watch Major Brown and let his movements lead you.",
        commands=("FOLLOW MAJOR",),
        response="You trail Major Brown and uncover the path to the opium connection.",
        look="Major Brown's behavior is suspicious enough to justify a tail.",
        add_flags=("followed_major",),
        absolute_time="Mon 14:30",
    ),
    Step(
        location="Rented House",
        objective="Inspect the bed in Basil's rented house.",
        commands=("LOOK BED",),
        response="The bed tells you Basil staged normality more carefully than innocence.",
        look="The rented house looks lived in, but not honestly lived in.",
        advance_minutes=5,
    ),
    Step(
        location="Rented House",
        objective="Inspect the window.",
        commands=("LOOK WINDOW",),
        response="The window helps explain how Basil wanted others to read the house.",
        look="The window frame holds more information than the furniture.",
        advance_minutes=4,
    ),
    Step(
        location="Rented House",
        objective="Inspect the gramophone.",
        commands=("LOOK GRAMOPHONE",),
        response="The gramophone points to an alibi built on sound and timing.",
        look="A gramophone sits too neatly in the room to be decoration.",
        add_flags=("gramophone_alibi_found",),
        advance_minutes=4,
    ),
    Step(
        location="Rented House",
        objective="Inspect the piano.",
        commands=("LOOK PIANO",),
        response="The piano completes the shape of Basil's deception.",
        look="The piano contributes to the false portrait Basil wanted seen.",
        add_flags=("basil_alibi_broken",),
        advance_minutes=4,
    ),
    Step(
        location="Opium Den",
        objective="Question Major Brown in the opium den.",
        commands=("QUESTION MAJOR", "ASK MAJOR"),
        response="Major Brown is compromised, but he is not your killer. He is tangled in vice, not murder.",
        look="The den stinks of smoke, secrecy, and embarrassment.",
        advance_minutes=7,
        require_flags=("followed_major",),
    ),
    Step(
        location="Leatherhead",
        objective="Report to Lestrade that the Major is innocent.",
        commands=("LESGRADE MAJOR IS INNOCENT", "LESTRADE MAJOR IS INNOCENT", "STRAKER MAJOR IS INNOCENT"),
        response="Lestrade resists the conclusion, but he listens. You now have room to look elsewhere.",
        look="Lestrade is eager for an arrest, not a subtle truth.",
        add_flags=("major_cleared",),
        advance_minutes=3,
    ),
    Step(
        location="Brown House",
        objective="Open Basil Brown's safe.",
        commands=("OPEN SAFE",),
        response="Inside the safe, Basil has kept exactly the sort of evidence a desperate man thinks is secure.",
        look="The safe is the sort of object that invites opening before explaining.",
        add_flags=("safe_opened",),
        advance_minutes=6,
        require_flags=("basil_alibi_broken",),
    ),
    Step(
        location="Brown House",
        objective="Read the letters from the safe.",
        commands=("READ LETTERS", "LOOK LETTERS"),
        response="The letters reveal pressure, fear, and the slow closing of options around Mrs. Brown.",
        look="A bundle of letters waits in the safe.",
        add_flags=("letters_read",),
        advance_minutes=5,
        require_flags=("safe_opened",),
    ),
    Step(
        location="Leatherhead Stream",
        objective="Examine the stream to test your new theory.",
        commands=("LOOK STREAM",),
        response="The stream confirms Mrs. Brown likely killed herself after learning the truth about Basil.",
        look="The water gives up the answer only when you already know what to ask.",
        add_flags=("mrs_brown_suicide_proved",),
        advance_minutes=7,
        require_flags=("letters_read",),
    ),
    Step(
        location="Portman Street",
        objective="Search Tricia's safe.",
        commands=("OPEN SAFE",),
        response="Tricia's safe yields the next set of connections in the chain.",
        look="Portman Street is respectable on the surface and rotten underneath.",
        absolute_time="Tue 02:30",
    ),
    Step(
        location="Portman Street",
        objective="Read the note in the safe.",
        commands=("READ NOTE",),
        response="The note points you toward the pressure being applied from several sides at once.",
        look="A note in the safe waits for a careful reading.",
        advance_minutes=4,
    ),
    Step(
        location="Portman Street",
        objective="Examine the folder.",
        commands=("LOOK FOLDER",),
        response="The folder ties names, plans, and motive more tightly together.",
        look="A folder of papers sits in the safe.",
        add_flags=("tricia_folder_found",),
        advance_minutes=5,
    ),
    Step(
        location="Portman Street",
        objective="Collect Tricia's clothes as evidence.",
        commands=("TAKE CLOTHES",),
        response="You collect the clothes. They will matter when testimony starts to shift.",
        look="The clothes are folded nearby.",
        add_items=("tricia_clothes",),
        advance_minutes=2,
    ),
    Step(
        location="Portman Street",
        objective="Question Mrs. Jones.",
        commands=("QUESTION MRS JONES", "ASK MRS JONES"),
        response="Mrs. Jones finally cracks and confesses enough to move the case forward.",
        look="Mrs. Jones looks like someone who has been carrying too much for too long.",
        add_flags=("mrs_jones_confessed",),
        advance_minutes=8,
        require_flags=("tricia_folder_found",),
    ),
    Step(
        location="Scotland Yard",
        objective="Give the recovered clothes to Lestrade.",
        commands=("GIVE CLOTHES TO LESTRADE", "LESTRADE TAKE CLOTHES"),
        response="Lestrade takes custody of the clothes and starts to see how your theory is knitting together.",
        look="Scotland Yard hums with clerks, boots, and bad guesses.",
        add_flags=("clothes_logged",),
        remove_items=("tricia_clothes",),
        advance_minutes=5,
        require_flags=("mrs_jones_confessed",),
    ),
    Step(
        location="Basil's House",
        objective="Put on the disguises before entering Basil's place.",
        commands=("WEAR DISGUISES",),
        response="You assume a new identity and approach Basil's house without announcing Holmes.",
        look="This is the moment the disguise kit was meant for.",
        add_flags=("disguised_for_basil",),
        absolute_time="Tue 17:30",
        require_items=("disguises",),
    ),
    Step(
        location="Basil's House",
        objective="Search for the first note.",
        commands=("LOOK NOTE", "LOOK FOR NOTE"),
        response="The first note sharpens the motive: hidden plans, money, and leverage.",
        look="Basil's house feels like a stage set built over panic.",
        add_flags=("first_plan_note_found",),
        advance_minutes=5,
        require_flags=("disguised_for_basil",),
    ),
    Step(
        location="Basil's House",
        objective="Search for the singed note.",
        commands=("LOOK SINGED NOTE", "TAKE SINGED NOTE"),
        response="The singed note is damaged, but not beyond use. It points toward the sale of the plans.",
        look="A partly ruined scrap of paper waits where only a careful search would find it.",
        add_items=("singed_note",),
        add_flags=("singed_note_found",),
        advance_minutes=5,
    ),
    Step(
        location="Basil's House",
        objective="Read the singed note.",
        commands=("READ SINGED NOTE", "READ NOTE"),
        response="The fragments are enough. Basil means to sell the stolen plans.",
        look="The singed note is still legible in all the ways that matter.",
        add_flags=("plans_sale_confirmed",),
        advance_minutes=4,
        require_items=("singed_note",),
    ),
    Step(
        location="Scotland Yard",
        objective="Warn Lestrade that Basil is about to sell the plans.",
        commands=("LESTRADE BASIL HAS THE PLANS", "TELL LESTRADE BASIL HAS THE PLANS"),
        response="Lestrade finally moves with urgency. The case is no longer just murder; it is espionage.",
        look="Lestrade is ready for action once you give him a target.",
        add_flags=("lestrade_briefed",),
        advance_minutes=4,
        require_flags=("plans_sale_confirmed",),
    ),
    Step(
        location="Old Mill Road",
        objective="Search the meeting place.",
        commands=("LOOK", "SEARCH AREA"),
        response="The meeting point is real. Basil is committed now, and so are you.",
        look="Old Mill Road is quiet in the wrong way.",
        absolute_time="Wed 15:30",
        add_flags=("old_mill_checked",),
    ),
    Step(
        location="Old Mill Road",
        objective="Wait for Basil's move.",
        commands=("WAIT",),
        response="The wait pays off. You pick up the final movement and know where the chase will end.",
        look="You hide and watch the road.",
        advance_minutes=20,
    ),
    Step(
        location="Victoria Station",
        objective="Get to Victoria Station before Basil escapes.",
        commands=("GO TO VICTORIA STATION", "VICTORIA STATION", "HAIL CAB"),
        response="You race to Victoria Station as the final net closes.",
        look="Only speed matters now.",
        absolute_time="Wed 17:55",
    ),
    Step(
        location="Victoria Station",
        objective="Confront Basil Brown and finish the case.",
        commands=("ARREST BASIL", "CONFRONT BASIL", "STOP BASIL"),
        response="Basil Brown breaks at Victoria Station. With the murders, the blackmail, and the stolen plans laid bare, the case is finally solved.",
        look="The station is crowded, loud, and perfect for a desperate escape attempt.",
        add_flags=("case_solved",),
        advance_minutes=5,
    ),
]


@dataclass
class GameState:
    step_index: int = 0
    time_minutes: int = START_OF_CASE
    inventory: set[str] = field(default_factory=set)
    flags: set[str] = field(default_factory=set)

    @property
    def current_step(self) -> Step:
        return STEPS[self.step_index]

    @property
    def solved(self) -> bool:
        return "case_solved" in self.flags

    def apply_step(self, step: Step) -> None:
        if step.absolute_time is not None:
            self.time_minutes = parse_time_spec(step.absolute_time)
        else:
            self.time_minutes += step.advance_minutes
        self.inventory.update(step.add_items)
        for item in step.remove_items:
            self.inventory.discard(item)
        self.flags.update(step.add_flags)
        self.step_index += 1


def render_help() -> str:
    return (
        "Commands: type short adventure commands such as LOOK, TAKE LAMP, READ NOTE,\n"
        "QUESTION BASIL, HAIL CAB, or WAIT. Utility commands: HELP, LOOK, INV, CASEBOOK, QUIT."
    )


def render_status(state: GameState) -> str:
    step = state.current_step
    inv = ", ".join(sorted(state.inventory)) if state.inventory else "nothing"
    return (
        f"Time: {format_time(state.time_minutes)}\n"
        f"Location: {step.location}\n"
        f"Inventory: {inv}\n"
        f"Objective: {step.objective}"
    )


def render_casebook(state: GameState) -> str:
    return (
        "Casebook\n"
        f"{render_status(state)}\n"
        "This reconstruction follows the original investigation's canonical path."
    )


def render_intro() -> str:
    return (
        "Sherlock Holmes\n"
        "Python reconstruction of the Commodore 64 investigation.\n\n"
        "This version preserves the case flow, the timed investigation beats, the disguises,\n"
        "the evidence chain, and the command-driven feel of the original while using a modern CLI.\n"
        "Type HELP if you want a quick command reminder.\n"
    )


def command_matches(step: Step, command: str) -> bool:
    return command in step.commands


def missing_requirements(step: Step, state: GameState) -> str | None:
    for item in step.require_items:
        if item not in state.inventory:
            return f"You still need {item} before that makes sense."
    for flag in step.require_flags:
        if flag not in state.flags:
            return "You are moving ahead of the evidence. Check the casebook and finish the current thread first."
    return None


def handle_command(state: GameState, raw_command: str) -> str:
    command = normalize_command(raw_command)
    if not command:
        return "Silence will not solve Leatherhead."
    if command in {"HELP", "?"}:
        return render_help()
    if command in {"INV", "I"}:
        inv = ", ".join(sorted(state.inventory)) if state.inventory else "nothing"
        return f"You are carrying {inv}."
    if command == "CASEBOOK":
        return render_casebook(state)
    if command in {"QUIT", "EXIT"}:
        raise SystemExit(0)

    step = state.current_step
    requirement_message = missing_requirements(step, state)
    if requirement_message is not None:
        return requirement_message
    if command_matches(step, command):
        state.apply_step(step)
        message = step.response
        if state.solved:
            return f"{message}\n\nCase closed at {format_time(state.time_minutes)}."
        next_status = render_status(state) if state.step_index < len(STEPS) else ""
        return f"{message}\n\n{next_status}"
    if command == "LOOK":
        return f"{step.look}\n\n{render_status(state)}"

    hint = step.objective.split(".")[0]
    return f"That does not move this lead forward. Current line of inquiry: {hint}."


def run_self_test() -> int:
    state = GameState()
    for step in STEPS:
        response = handle_command(state, step.commands[0])
        if not response:
            raise AssertionError("Empty response during self-test")
    if not state.solved:
        raise AssertionError("Case did not resolve")
    print("Self-test passed.")
    print(f"Reached: {format_time(state.time_minutes)}")
    return 0


def interactive() -> int:
    state = GameState()
    print(render_intro())
    print(render_status(state))
    while True:
        try:
            raw_command = input("\n> ")
        except EOFError:
            print()
            return 0
        try:
            print(handle_command(state, raw_command))
        except SystemExit as exc:
            return int(exc.code or 0)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Sherlock Holmes Python reconstruction")
    parser.add_argument("--self-test", action="store_true", help="run the canonical walkthrough automatically")
    args = parser.parse_args(argv)
    if args.self_test:
        return run_self_test()
    return interactive()


if __name__ == "__main__":
    sys.exit(main())
