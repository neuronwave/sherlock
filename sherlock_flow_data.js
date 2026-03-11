window.SHERLOCK_FLOW_DATA = {
  "title": "Sherlock Holmes Case Flow",
  "step_count": 52,
  "steps": [
    {
      "id": 1,
      "location": "221B Baker Street",
      "objective": "Step into the corridor and collect your disguises before the case begins.",
      "commands": [
        "OPEN DOOR"
      ],
      "response": "Mrs. Hudson lets you out. The cold morning air carries the promise of trouble.",
      "look": "Your rooms are ready for action. The hallway door is shut, Watson is nearby, and your disguises are still packed away.",
      "advance_minutes": 2,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 2,
      "location": "221B Baker Street",
      "objective": "Take the disguises. You will need them later.",
      "commands": [
        "TAKE DISGUISES"
      ],
      "response": "You collect the disguises and stow them for later use.",
      "look": "A neat bundle of theatrical disguises rests where you left it.",
      "advance_minutes": 1,
      "absolute_time": null,
      "add_items": [
        "disguises"
      ],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 3,
      "location": "221B Baker Street",
      "objective": "Wear the disguises long enough to establish the habit that the original game expects.",
      "commands": [
        "WEAR DISGUISES"
      ],
      "response": "You don the disguises briefly, making sure everything fits, then keep them close at hand.",
      "look": "A cracked mirror gives back a suspicious stranger. The disguise kit is serviceable.",
      "advance_minutes": 1,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "tested_disguises"
      ],
      "require_items": [
        "disguises"
      ],
      "require_flags": []
    },
    {
      "id": 4,
      "location": "221B Baker Street",
      "objective": "Speak to Watson to settle the room before the news arrives.",
      "commands": [
        "HELLO WATSON"
      ],
      "response": "Watson greets you warmly and settles in for another morning in Baker Street.",
      "look": "Watson waits with that familiar mixture of patience and concern.",
      "advance_minutes": 2,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 5,
      "location": "221B Baker Street",
      "objective": "Wait for the first report of the Leatherhead murders.",
      "commands": [
        "WAIT",
        "WAIT UNTIL 08 10"
      ],
      "response": "The calm breaks. News reaches Baker Street of two murders in Leatherhead, and Scotland Yard wants you involved.",
      "look": "The silence feels temporary. London is about to send you work.",
      "advance_minutes": 5,
      "absolute_time": "Mon 08:10",
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "murders_reported"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 6,
      "location": "221B Baker Street",
      "objective": "Take the lamp. It becomes important in the crime scene search.",
      "commands": [
        "TAKE LAMP"
      ],
      "response": "You pocket the lamp. A good detective never trusts daylight to last.",
      "look": "The lamp sits ready on the table.",
      "advance_minutes": 1,
      "absolute_time": null,
      "add_items": [
        "lamp"
      ],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": [
        "murders_reported"
      ]
    },
    {
      "id": 7,
      "location": "221B Baker Street",
      "objective": "Send Watson to Scotland Yard so the investigation can branch correctly.",
      "commands": [
        "WATSON GO TO SCOTLAND YARD"
      ],
      "response": "Watson leaves at once for Scotland Yard, happy to be useful.",
      "look": "Watson waits for instruction.",
      "advance_minutes": 3,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "watson_dispatched"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 8,
      "location": "Baker Street",
      "objective": "Leave Baker Street and head toward Kings Cross Road.",
      "commands": [
        "WEST"
      ],
      "response": "You head west through Baker Street traffic.",
      "look": "Baker Street stretches away between hansoms and pedestrians.",
      "advance_minutes": 3,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 9,
      "location": "Marylebone Road",
      "objective": "Move south to find faster transport.",
      "commands": [
        "SOUTH"
      ],
      "response": "You turn south and watch for a cab.",
      "look": "Road noise swells around you. A cab would save time.",
      "advance_minutes": 3,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 10,
      "location": "Marylebone Road",
      "objective": "Hail a cab.",
      "commands": [
        "HAIL CAB"
      ],
      "response": "A hansom pulls over. The driver waits for your destination.",
      "look": "A cab is within earshot if you call quickly.",
      "advance_minutes": 1,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 11,
      "location": "Cab",
      "objective": "Tell the driver to take you to Kings Cross Road.",
      "commands": [
        "KINGS CROSS ROAD",
        "GO TO KINGS CROSS ROAD",
        "CAB TO KINGS CROSS ROAD"
      ],
      "response": "The driver cracks the reins and takes you toward Kings Cross Road.",
      "look": "The cab rocks over London cobbles while you think through the case.",
      "advance_minutes": 8,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 12,
      "location": "Kings Cross Road",
      "objective": "Walk west toward the station side of the route.",
      "commands": [
        "WEST"
      ],
      "response": "You head west, closing on the route out toward Leatherhead.",
      "look": "You stand near the station approaches and the morning crowd thickens.",
      "advance_minutes": 2,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 13,
      "location": "Station Approach",
      "objective": "Go north and board the train to Leatherhead.",
      "commands": [
        "NORTH"
      ],
      "response": "You reach the platform in time to join Lestrade and Inspector Straker.",
      "look": "Steam and chatter fill the station. The Leatherhead train waits.",
      "advance_minutes": 3,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 14,
      "location": "Train to Leatherhead",
      "objective": "Take the train to the crime scene.",
      "commands": [
        "ENTER TRAIN",
        "BOARD TRAIN",
        "TRAIN"
      ],
      "response": "You board the train with Lestrade and Straker. The countryside opens as you plan your questions.",
      "look": "The train to Leatherhead is ready to depart.",
      "advance_minutes": 5,
      "absolute_time": "Mon 09:00",
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "at_leatherhead"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 15,
      "location": "Brown House",
      "objective": "Examine the first victim's body.",
      "commands": [
        "LOOK BODY",
        "LOOK CORPSE"
      ],
      "response": "Mrs. Brown is dead. The body and the room suggest fear, not calm.",
      "look": "Brown House is tense and disordered. Mrs. Brown's body dominates the room.",
      "advance_minutes": 5,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 16,
      "location": "Brown House",
      "objective": "Read the note found near the body.",
      "commands": [
        "READ NOTE"
      ],
      "response": "The note feels pointed rather than private. Someone wanted it found.",
      "look": "A note near the victim looks too convenient to ignore.",
      "advance_minutes": 4,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "read_brown_note"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 17,
      "location": "Brown House",
      "objective": "Inspect the bridge outside for a route in or out.",
      "commands": [
        "LOOK BRIDGE",
        "LOOK AT BRIDGE"
      ],
      "response": "The bridge confirms the murderer had a practical approach to the house.",
      "look": "The bridge offers the obvious route for a careful intruder.",
      "advance_minutes": 4,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "checked_bridge"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 18,
      "location": "Brown House",
      "objective": "Question Daphne Brown.",
      "commands": [
        "ASK DAPHNE",
        "QUESTION DAPHNE"
      ],
      "response": "Daphne gives you useful impressions, but grief and confusion cloud them.",
      "look": "Daphne is shaken, but she can still be questioned.",
      "advance_minutes": 6,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 19,
      "location": "Brown House",
      "objective": "Question Basil Brown.",
      "commands": [
        "ASK BASIL",
        "QUESTION BASIL"
      ],
      "response": "Basil is defensive. He is more worried about suspicion than sorrow.",
      "look": "Basil Brown watches every reaction in the room.",
      "advance_minutes": 6,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "basil_interviewed"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 20,
      "location": "Brown House Bedroom",
      "objective": "Search the bedroom and collect the bankbook.",
      "commands": [
        "TAKE BANKBOOK",
        "LOOK BEDROOM"
      ],
      "response": "A bankbook gives you a firmer lead than anyone's story so far.",
      "look": "The bedroom yields the sort of clue people forget to hide.",
      "advance_minutes": 5,
      "absolute_time": null,
      "add_items": [
        "bankbook"
      ],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 21,
      "location": "Brown House Bedroom",
      "objective": "Read the bankbook to connect money with motive.",
      "commands": [
        "READ BANKBOOK"
      ],
      "response": "The entries deepen the question of debt, leverage, and who knew what.",
      "look": "The bankbook is worth reading carefully.",
      "advance_minutes": 4,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "read_bankbook"
      ],
      "require_items": [
        "bankbook"
      ],
      "require_flags": []
    },
    {
      "id": 22,
      "location": "Brown House",
      "objective": "Question the cook.",
      "commands": [
        "QUESTION COOK",
        "ASK COOK"
      ],
      "response": "The cook fills in household routine and confirms what was ordinary before the murder.",
      "look": "The servants know more about timing than they first admit.",
      "advance_minutes": 5,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 23,
      "location": "Brown House",
      "objective": "Question the gardener.",
      "commands": [
        "QUESTION GARDENER",
        "ASK GARDENER"
      ],
      "response": "The gardener's account helps establish movements outside the house.",
      "look": "The gardener is reluctant, but not silent.",
      "advance_minutes": 5,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "brown_house_complete"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 24,
      "location": "Mrs. Jones's House",
      "objective": "Inspect Mrs. Jones's body.",
      "commands": [
        "LOOK BODY",
        "LOOK CORPSE"
      ],
      "response": "Mrs. Jones died differently. The pattern is broader than a single domestic quarrel.",
      "look": "The second crime scene has a different emotional temperature, but the same deliberate touch.",
      "advance_minutes": 5,
      "absolute_time": "Mon 10:30",
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 25,
      "location": "Mrs. Jones's House",
      "objective": "Search for the hidden room.",
      "commands": [
        "LOOK SECRET ROOM",
        "SEARCH SECRET ROOM"
      ],
      "response": "A concealed space changes the scale of the affair. This was organized.",
      "look": "There is just enough irregularity in the walls and furniture to betray a secret.",
      "advance_minutes": 6,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "secret_room_found"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 26,
      "location": "Mrs. Jones's House",
      "objective": "Examine the folded clothes and realize their importance.",
      "commands": [
        "LOOK CLOTHES"
      ],
      "response": "The clothes matter. You decide Watson should take custody of them.",
      "look": "A small pile of clothing has the quiet weight of evidence.",
      "advance_minutes": 4,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "clothes_found"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 27,
      "location": "Mrs. Jones's House",
      "objective": "Send Watson for the clothes.",
      "commands": [
        "WATSON GET CLOTHES"
      ],
      "response": "Watson takes the clothes for safekeeping.",
      "look": "The clothes should not remain here unguarded.",
      "advance_minutes": 2,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "watson_has_clothes"
      ],
      "require_items": [],
      "require_flags": [
        "clothes_found"
      ]
    },
    {
      "id": 28,
      "location": "Leatherhead",
      "objective": "Watch Major Brown and let his movements lead you.",
      "commands": [
        "FOLLOW MAJOR"
      ],
      "response": "You trail Major Brown and uncover the path to the opium connection.",
      "look": "Major Brown's behavior is suspicious enough to justify a tail.",
      "advance_minutes": 5,
      "absolute_time": "Mon 14:30",
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "followed_major"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 29,
      "location": "Rented House",
      "objective": "Inspect the bed in Basil's rented house.",
      "commands": [
        "LOOK BED"
      ],
      "response": "The bed tells you Basil staged normality more carefully than innocence.",
      "look": "The rented house looks lived in, but not honestly lived in.",
      "advance_minutes": 5,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 30,
      "location": "Rented House",
      "objective": "Inspect the window.",
      "commands": [
        "LOOK WINDOW"
      ],
      "response": "The window helps explain how Basil wanted others to read the house.",
      "look": "The window frame holds more information than the furniture.",
      "advance_minutes": 4,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 31,
      "location": "Rented House",
      "objective": "Inspect the gramophone.",
      "commands": [
        "LOOK GRAMOPHONE"
      ],
      "response": "The gramophone points to an alibi built on sound and timing.",
      "look": "A gramophone sits too neatly in the room to be decoration.",
      "advance_minutes": 4,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "gramophone_alibi_found"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 32,
      "location": "Rented House",
      "objective": "Inspect the piano.",
      "commands": [
        "LOOK PIANO"
      ],
      "response": "The piano completes the shape of Basil's deception.",
      "look": "The piano contributes to the false portrait Basil wanted seen.",
      "advance_minutes": 4,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "basil_alibi_broken"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 33,
      "location": "Opium Den",
      "objective": "Question Major Brown in the opium den.",
      "commands": [
        "QUESTION MAJOR",
        "ASK MAJOR"
      ],
      "response": "Major Brown is compromised, but he is not your killer. He is tangled in vice, not murder.",
      "look": "The den stinks of smoke, secrecy, and embarrassment.",
      "advance_minutes": 7,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": [
        "followed_major"
      ]
    },
    {
      "id": 34,
      "location": "Leatherhead",
      "objective": "Report to Lestrade that the Major is innocent.",
      "commands": [
        "LESGRADE MAJOR IS INNOCENT",
        "LESTRADE MAJOR IS INNOCENT",
        "STRAKER MAJOR IS INNOCENT"
      ],
      "response": "Lestrade resists the conclusion, but he listens. You now have room to look elsewhere.",
      "look": "Lestrade is eager for an arrest, not a subtle truth.",
      "advance_minutes": 3,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "major_cleared"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 35,
      "location": "Brown House",
      "objective": "Open Basil Brown's safe.",
      "commands": [
        "OPEN SAFE"
      ],
      "response": "Inside the safe, Basil has kept exactly the sort of evidence a desperate man thinks is secure.",
      "look": "The safe is the sort of object that invites opening before explaining.",
      "advance_minutes": 6,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "safe_opened"
      ],
      "require_items": [],
      "require_flags": [
        "basil_alibi_broken"
      ]
    },
    {
      "id": 36,
      "location": "Brown House",
      "objective": "Read the letters from the safe.",
      "commands": [
        "READ LETTERS",
        "LOOK LETTERS"
      ],
      "response": "The letters reveal pressure, fear, and the slow closing of options around Mrs. Brown.",
      "look": "A bundle of letters waits in the safe.",
      "advance_minutes": 5,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "letters_read"
      ],
      "require_items": [],
      "require_flags": [
        "safe_opened"
      ]
    },
    {
      "id": 37,
      "location": "Leatherhead Stream",
      "objective": "Examine the stream to test your new theory.",
      "commands": [
        "LOOK STREAM"
      ],
      "response": "The stream confirms Mrs. Brown likely killed herself after learning the truth about Basil.",
      "look": "The water gives up the answer only when you already know what to ask.",
      "advance_minutes": 7,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "mrs_brown_suicide_proved"
      ],
      "require_items": [],
      "require_flags": [
        "letters_read"
      ]
    },
    {
      "id": 38,
      "location": "Portman Street",
      "objective": "Search Tricia's safe.",
      "commands": [
        "OPEN SAFE"
      ],
      "response": "Tricia's safe yields the next set of connections in the chain.",
      "look": "Portman Street is respectable on the surface and rotten underneath.",
      "advance_minutes": 5,
      "absolute_time": "Tue 02:30",
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 39,
      "location": "Portman Street",
      "objective": "Read the note in the safe.",
      "commands": [
        "READ NOTE"
      ],
      "response": "The note points you toward the pressure being applied from several sides at once.",
      "look": "A note in the safe waits for a careful reading.",
      "advance_minutes": 4,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 40,
      "location": "Portman Street",
      "objective": "Examine the folder.",
      "commands": [
        "LOOK FOLDER"
      ],
      "response": "The folder ties names, plans, and motive more tightly together.",
      "look": "A folder of papers sits in the safe.",
      "advance_minutes": 5,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "tricia_folder_found"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 41,
      "location": "Portman Street",
      "objective": "Collect Tricia's clothes as evidence.",
      "commands": [
        "TAKE CLOTHES"
      ],
      "response": "You collect the clothes. They will matter when testimony starts to shift.",
      "look": "The clothes are folded nearby.",
      "advance_minutes": 2,
      "absolute_time": null,
      "add_items": [
        "tricia_clothes"
      ],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 42,
      "location": "Portman Street",
      "objective": "Question Mrs. Jones.",
      "commands": [
        "QUESTION MRS JONES",
        "ASK MRS JONES"
      ],
      "response": "Mrs. Jones finally cracks and confesses enough to move the case forward.",
      "look": "Mrs. Jones looks like someone who has been carrying too much for too long.",
      "advance_minutes": 8,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "mrs_jones_confessed"
      ],
      "require_items": [],
      "require_flags": [
        "tricia_folder_found"
      ]
    },
    {
      "id": 43,
      "location": "Scotland Yard",
      "objective": "Give the recovered clothes to Lestrade.",
      "commands": [
        "GIVE CLOTHES TO LESTRADE",
        "LESTRADE TAKE CLOTHES"
      ],
      "response": "Lestrade takes custody of the clothes and starts to see how your theory is knitting together.",
      "look": "Scotland Yard hums with clerks, boots, and bad guesses.",
      "advance_minutes": 5,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [
        "tricia_clothes"
      ],
      "add_flags": [
        "clothes_logged"
      ],
      "require_items": [],
      "require_flags": [
        "mrs_jones_confessed"
      ]
    },
    {
      "id": 44,
      "location": "Basil's House",
      "objective": "Put on the disguises before entering Basil's place.",
      "commands": [
        "WEAR DISGUISES"
      ],
      "response": "You assume a new identity and approach Basil's house without announcing Holmes.",
      "look": "This is the moment the disguise kit was meant for.",
      "advance_minutes": 5,
      "absolute_time": "Tue 17:30",
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "disguised_for_basil"
      ],
      "require_items": [
        "disguises"
      ],
      "require_flags": []
    },
    {
      "id": 45,
      "location": "Basil's House",
      "objective": "Search for the first note.",
      "commands": [
        "LOOK NOTE",
        "LOOK FOR NOTE"
      ],
      "response": "The first note sharpens the motive: hidden plans, money, and leverage.",
      "look": "Basil's house feels like a stage set built over panic.",
      "advance_minutes": 5,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "first_plan_note_found"
      ],
      "require_items": [],
      "require_flags": [
        "disguised_for_basil"
      ]
    },
    {
      "id": 46,
      "location": "Basil's House",
      "objective": "Search for the singed note.",
      "commands": [
        "LOOK SINGED NOTE",
        "TAKE SINGED NOTE"
      ],
      "response": "The singed note is damaged, but not beyond use. It points toward the sale of the plans.",
      "look": "A partly ruined scrap of paper waits where only a careful search would find it.",
      "advance_minutes": 5,
      "absolute_time": null,
      "add_items": [
        "singed_note"
      ],
      "remove_items": [],
      "add_flags": [
        "singed_note_found"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 47,
      "location": "Basil's House",
      "objective": "Read the singed note.",
      "commands": [
        "READ SINGED NOTE",
        "READ NOTE"
      ],
      "response": "The fragments are enough. Basil means to sell the stolen plans.",
      "look": "The singed note is still legible in all the ways that matter.",
      "advance_minutes": 4,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "plans_sale_confirmed"
      ],
      "require_items": [
        "singed_note"
      ],
      "require_flags": []
    },
    {
      "id": 48,
      "location": "Scotland Yard",
      "objective": "Warn Lestrade that Basil is about to sell the plans.",
      "commands": [
        "LESTRADE BASIL HAS THE PLANS",
        "TELL LESTRADE BASIL HAS THE PLANS"
      ],
      "response": "Lestrade finally moves with urgency. The case is no longer just murder; it is espionage.",
      "look": "Lestrade is ready for action once you give him a target.",
      "advance_minutes": 4,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "lestrade_briefed"
      ],
      "require_items": [],
      "require_flags": [
        "plans_sale_confirmed"
      ]
    },
    {
      "id": 49,
      "location": "Old Mill Road",
      "objective": "Search the meeting place.",
      "commands": [
        "LOOK",
        "SEARCH AREA"
      ],
      "response": "The meeting point is real. Basil is committed now, and so are you.",
      "look": "Old Mill Road is quiet in the wrong way.",
      "advance_minutes": 5,
      "absolute_time": "Wed 15:30",
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "old_mill_checked"
      ],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 50,
      "location": "Old Mill Road",
      "objective": "Wait for Basil's move.",
      "commands": [
        "WAIT"
      ],
      "response": "The wait pays off. You pick up the final movement and know where the chase will end.",
      "look": "You hide and watch the road.",
      "advance_minutes": 20,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 51,
      "location": "Victoria Station",
      "objective": "Get to Victoria Station before Basil escapes.",
      "commands": [
        "GO TO VICTORIA STATION",
        "VICTORIA STATION",
        "HAIL CAB"
      ],
      "response": "You race to Victoria Station as the final net closes.",
      "look": "Only speed matters now.",
      "advance_minutes": 5,
      "absolute_time": "Wed 17:55",
      "add_items": [],
      "remove_items": [],
      "add_flags": [],
      "require_items": [],
      "require_flags": []
    },
    {
      "id": 52,
      "location": "Victoria Station",
      "objective": "Confront Basil Brown and finish the case.",
      "commands": [
        "ARREST BASIL",
        "CONFRONT BASIL",
        "STOP BASIL"
      ],
      "response": "Basil Brown breaks at Victoria Station. With the murders, the blackmail, and the stolen plans laid bare, the case is finally solved.",
      "look": "The station is crowded, loud, and perfect for a desperate escape attempt.",
      "advance_minutes": 5,
      "absolute_time": null,
      "add_items": [],
      "remove_items": [],
      "add_flags": [
        "case_solved"
      ],
      "require_items": [],
      "require_flags": []
    }
  ]
};
