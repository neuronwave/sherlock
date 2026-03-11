#!/usr/bin/env ruby
# frozen_string_literal: true

require "optparse"
require "set"

START_OF_CASE = 8 * 60
DAY_NAMES = %w[Mon Tue Wed Thu Fri].freeze

Step = Struct.new(
  :location,
  :objective,
  :commands,
  :response,
  :look,
  :advance_minutes,
  :absolute_time,
  :add_items,
  :remove_items,
  :add_flags,
  :require_items,
  :require_flags,
  keyword_init: true
)

def step(**kwargs)
  defaults = {
    advance_minutes: 5,
    absolute_time: nil,
    add_items: [],
    remove_items: [],
    add_flags: [],
    require_items: [],
    require_flags: []
  }
  Step.new(**defaults.merge(kwargs))
end

STEPS = [
  step(
    location: "221B Baker Street",
    objective: "Step into the corridor and collect your disguises before the case begins.",
    commands: ["OPEN DOOR"],
    response: "Mrs. Hudson lets you out. The cold morning air carries the promise of trouble.",
    look: "Your rooms are ready for action. The hallway door is shut, Watson is nearby, and your disguises are still packed away.",
    advance_minutes: 2
  ),
  step(
    location: "221B Baker Street",
    objective: "Take the disguises. You will need them later.",
    commands: ["TAKE DISGUISES"],
    response: "You collect the disguises and stow them for later use.",
    look: "A neat bundle of theatrical disguises rests where you left it.",
    add_items: ["disguises"],
    advance_minutes: 1
  ),
  step(
    location: "221B Baker Street",
    objective: "Wear the disguises long enough to establish the habit that the original game expects.",
    commands: ["WEAR DISGUISES"],
    response: "You don the disguises briefly, making sure everything fits, then keep them close at hand.",
    look: "A cracked mirror gives back a suspicious stranger. The disguise kit is serviceable.",
    add_flags: ["tested_disguises"],
    advance_minutes: 1,
    require_items: ["disguises"]
  ),
  step(
    location: "221B Baker Street",
    objective: "Speak to Watson to settle the room before the news arrives.",
    commands: ["HELLO WATSON"],
    response: "Watson greets you warmly and settles in for another morning in Baker Street.",
    look: "Watson waits with that familiar mixture of patience and concern.",
    advance_minutes: 2
  ),
  step(
    location: "221B Baker Street",
    objective: "Wait for the first report of the Leatherhead murders.",
    commands: ["WAIT", "WAIT UNTIL 08 10"],
    response: "The calm breaks. News reaches Baker Street of two murders in Leatherhead, and Scotland Yard wants you involved.",
    look: "The silence feels temporary. London is about to send you work.",
    absolute_time: "Mon 08:10",
    add_flags: ["murders_reported"]
  ),
  step(
    location: "221B Baker Street",
    objective: "Take the lamp. It becomes important in the crime scene search.",
    commands: ["TAKE LAMP"],
    response: "You pocket the lamp. A good detective never trusts daylight to last.",
    look: "The lamp sits ready on the table.",
    add_items: ["lamp"],
    advance_minutes: 1,
    require_flags: ["murders_reported"]
  ),
  step(
    location: "221B Baker Street",
    objective: "Send Watson to Scotland Yard so the investigation can branch correctly.",
    commands: ["WATSON GO TO SCOTLAND YARD"],
    response: "Watson leaves at once for Scotland Yard, happy to be useful.",
    look: "Watson waits for instruction.",
    add_flags: ["watson_dispatched"],
    advance_minutes: 3
  ),
  step(
    location: "Baker Street",
    objective: "Leave Baker Street and head toward Kings Cross Road.",
    commands: ["WEST"],
    response: "You head west through Baker Street traffic.",
    look: "Baker Street stretches away between hansoms and pedestrians.",
    advance_minutes: 3
  ),
  step(
    location: "Marylebone Road",
    objective: "Move south to find faster transport.",
    commands: ["SOUTH"],
    response: "You turn south and watch for a cab.",
    look: "Road noise swells around you. A cab would save time.",
    advance_minutes: 3
  ),
  step(
    location: "Marylebone Road",
    objective: "Hail a cab.",
    commands: ["HAIL CAB"],
    response: "A hansom pulls over. The driver waits for your destination.",
    look: "A cab is within earshot if you call quickly.",
    advance_minutes: 1
  ),
  step(
    location: "Cab",
    objective: "Tell the driver to take you to Kings Cross Road.",
    commands: ["KINGS CROSS ROAD", "GO TO KINGS CROSS ROAD", "CAB TO KINGS CROSS ROAD"],
    response: "The driver cracks the reins and takes you toward Kings Cross Road.",
    look: "The cab rocks over London cobbles while you think through the case.",
    advance_minutes: 8
  ),
  step(
    location: "Kings Cross Road",
    objective: "Walk west toward the station side of the route.",
    commands: ["WEST"],
    response: "You head west, closing on the route out toward Leatherhead.",
    look: "You stand near the station approaches and the morning crowd thickens.",
    advance_minutes: 2
  ),
  step(
    location: "Station Approach",
    objective: "Go north and board the train to Leatherhead.",
    commands: ["NORTH"],
    response: "You reach the platform in time to join Lestrade and Inspector Straker.",
    look: "Steam and chatter fill the station. The Leatherhead train waits.",
    advance_minutes: 3
  ),
  step(
    location: "Train to Leatherhead",
    objective: "Take the train to the crime scene.",
    commands: ["ENTER TRAIN", "BOARD TRAIN", "TRAIN"],
    response: "You board the train with Lestrade and Straker. The countryside opens as you plan your questions.",
    look: "The train to Leatherhead is ready to depart.",
    absolute_time: "Mon 09:00",
    add_flags: ["at_leatherhead"]
  ),
  step(
    location: "Brown House",
    objective: "Examine the first victim's body.",
    commands: ["LOOK BODY", "LOOK CORPSE"],
    response: "Mrs. Brown is dead. The body and the room suggest fear, not calm.",
    look: "Brown House is tense and disordered. Mrs. Brown's body dominates the room.",
    advance_minutes: 5
  ),
  step(
    location: "Brown House",
    objective: "Read the note found near the body.",
    commands: ["READ NOTE"],
    response: "The note feels pointed rather than private. Someone wanted it found.",
    look: "A note near the victim looks too convenient to ignore.",
    add_flags: ["read_brown_note"],
    advance_minutes: 4
  ),
  step(
    location: "Brown House",
    objective: "Inspect the bridge outside for a route in or out.",
    commands: ["LOOK BRIDGE", "LOOK AT BRIDGE"],
    response: "The bridge confirms the murderer had a practical approach to the house.",
    look: "The bridge offers the obvious route for a careful intruder.",
    add_flags: ["checked_bridge"],
    advance_minutes: 4
  ),
  step(
    location: "Brown House",
    objective: "Question Daphne Brown.",
    commands: ["ASK DAPHNE", "QUESTION DAPHNE"],
    response: "Daphne gives you useful impressions, but grief and confusion cloud them.",
    look: "Daphne is shaken, but she can still be questioned.",
    advance_minutes: 6
  ),
  step(
    location: "Brown House",
    objective: "Question Basil Brown.",
    commands: ["ASK BASIL", "QUESTION BASIL"],
    response: "Basil is defensive. He is more worried about suspicion than sorrow.",
    look: "Basil Brown watches every reaction in the room.",
    add_flags: ["basil_interviewed"],
    advance_minutes: 6
  ),
  step(
    location: "Brown House Bedroom",
    objective: "Search the bedroom and collect the bankbook.",
    commands: ["TAKE BANKBOOK", "LOOK BEDROOM"],
    response: "A bankbook gives you a firmer lead than anyone's story so far.",
    look: "The bedroom yields the sort of clue people forget to hide.",
    add_items: ["bankbook"],
    advance_minutes: 5
  ),
  step(
    location: "Brown House Bedroom",
    objective: "Read the bankbook to connect money with motive.",
    commands: ["READ BANKBOOK"],
    response: "The entries deepen the question of debt, leverage, and who knew what.",
    look: "The bankbook is worth reading carefully.",
    add_flags: ["read_bankbook"],
    advance_minutes: 4,
    require_items: ["bankbook"]
  ),
  step(
    location: "Brown House",
    objective: "Question the cook.",
    commands: ["QUESTION COOK", "ASK COOK"],
    response: "The cook fills in household routine and confirms what was ordinary before the murder.",
    look: "The servants know more about timing than they first admit.",
    advance_minutes: 5
  ),
  step(
    location: "Brown House",
    objective: "Question the gardener.",
    commands: ["QUESTION GARDENER", "ASK GARDENER"],
    response: "The gardener's account helps establish movements outside the house.",
    look: "The gardener is reluctant, but not silent.",
    add_flags: ["brown_house_complete"],
    advance_minutes: 5
  ),
  step(
    location: "Mrs. Jones's House",
    objective: "Inspect Mrs. Jones's body.",
    commands: ["LOOK BODY", "LOOK CORPSE"],
    response: "Mrs. Jones died differently. The pattern is broader than a single domestic quarrel.",
    look: "The second crime scene has a different emotional temperature, but the same deliberate touch.",
    absolute_time: "Mon 10:30"
  ),
  step(
    location: "Mrs. Jones's House",
    objective: "Search for the hidden room.",
    commands: ["LOOK SECRET ROOM", "SEARCH SECRET ROOM"],
    response: "A concealed space changes the scale of the affair. This was organized.",
    look: "There is just enough irregularity in the walls and furniture to betray a secret.",
    add_flags: ["secret_room_found"],
    advance_minutes: 6
  ),
  step(
    location: "Mrs. Jones's House",
    objective: "Examine the folded clothes and realize their importance.",
    commands: ["LOOK CLOTHES"],
    response: "The clothes matter. You decide Watson should take custody of them.",
    look: "A small pile of clothing has the quiet weight of evidence.",
    add_flags: ["clothes_found"],
    advance_minutes: 4
  ),
  step(
    location: "Mrs. Jones's House",
    objective: "Send Watson for the clothes.",
    commands: ["WATSON GET CLOTHES"],
    response: "Watson takes the clothes for safekeeping.",
    look: "The clothes should not remain here unguarded.",
    add_flags: ["watson_has_clothes"],
    advance_minutes: 2,
    require_flags: ["clothes_found"]
  ),
  step(
    location: "Leatherhead",
    objective: "Watch Major Brown and let his movements lead you.",
    commands: ["FOLLOW MAJOR"],
    response: "You trail Major Brown and uncover the path to the opium connection.",
    look: "Major Brown's behavior is suspicious enough to justify a tail.",
    add_flags: ["followed_major"],
    absolute_time: "Mon 14:30"
  ),
  step(
    location: "Rented House",
    objective: "Inspect the bed in Basil's rented house.",
    commands: ["LOOK BED"],
    response: "The bed tells you Basil staged normality more carefully than innocence.",
    look: "The rented house looks lived in, but not honestly lived in.",
    advance_minutes: 5
  ),
  step(
    location: "Rented House",
    objective: "Inspect the window.",
    commands: ["LOOK WINDOW"],
    response: "The window helps explain how Basil wanted others to read the house.",
    look: "The window frame holds more information than the furniture.",
    advance_minutes: 4
  ),
  step(
    location: "Rented House",
    objective: "Inspect the gramophone.",
    commands: ["LOOK GRAMOPHONE"],
    response: "The gramophone points to an alibi built on sound and timing.",
    look: "A gramophone sits too neatly in the room to be decoration.",
    add_flags: ["gramophone_alibi_found"],
    advance_minutes: 4
  ),
  step(
    location: "Rented House",
    objective: "Inspect the piano.",
    commands: ["LOOK PIANO"],
    response: "The piano completes the shape of Basil's deception.",
    look: "The piano contributes to the false portrait Basil wanted seen.",
    add_flags: ["basil_alibi_broken"],
    advance_minutes: 4
  ),
  step(
    location: "Opium Den",
    objective: "Question Major Brown in the opium den.",
    commands: ["QUESTION MAJOR", "ASK MAJOR"],
    response: "Major Brown is compromised, but he is not your killer. He is tangled in vice, not murder.",
    look: "The den stinks of smoke, secrecy, and embarrassment.",
    advance_minutes: 7,
    require_flags: ["followed_major"]
  ),
  step(
    location: "Leatherhead",
    objective: "Report to Lestrade that the Major is innocent.",
    commands: ["LESGRADE MAJOR IS INNOCENT", "LESTRADE MAJOR IS INNOCENT", "STRAKER MAJOR IS INNOCENT"],
    response: "Lestrade resists the conclusion, but he listens. You now have room to look elsewhere.",
    look: "Lestrade is eager for an arrest, not a subtle truth.",
    add_flags: ["major_cleared"],
    advance_minutes: 3
  ),
  step(
    location: "Brown House",
    objective: "Open Basil Brown's safe.",
    commands: ["OPEN SAFE"],
    response: "Inside the safe, Basil has kept exactly the sort of evidence a desperate man thinks is secure.",
    look: "The safe is the sort of object that invites opening before explaining.",
    add_flags: ["safe_opened"],
    advance_minutes: 6,
    require_flags: ["basil_alibi_broken"]
  ),
  step(
    location: "Brown House",
    objective: "Read the letters from the safe.",
    commands: ["READ LETTERS", "LOOK LETTERS"],
    response: "The letters reveal pressure, fear, and the slow closing of options around Mrs. Brown.",
    look: "A bundle of letters waits in the safe.",
    add_flags: ["letters_read"],
    advance_minutes: 5,
    require_flags: ["safe_opened"]
  ),
  step(
    location: "Leatherhead Stream",
    objective: "Examine the stream to test your new theory.",
    commands: ["LOOK STREAM"],
    response: "The stream confirms Mrs. Brown likely killed herself after learning the truth about Basil.",
    look: "The water gives up the answer only when you already know what to ask.",
    add_flags: ["mrs_brown_suicide_proved"],
    advance_minutes: 7,
    require_flags: ["letters_read"]
  ),
  step(
    location: "Portman Street",
    objective: "Search Tricia's safe.",
    commands: ["OPEN SAFE"],
    response: "Tricia's safe yields the next set of connections in the chain.",
    look: "Portman Street is respectable on the surface and rotten underneath.",
    absolute_time: "Tue 02:30"
  ),
  step(
    location: "Portman Street",
    objective: "Read the note in the safe.",
    commands: ["READ NOTE"],
    response: "The note points you toward the pressure being applied from several sides at once.",
    look: "A note in the safe waits for a careful reading.",
    advance_minutes: 4
  ),
  step(
    location: "Portman Street",
    objective: "Examine the folder.",
    commands: ["LOOK FOLDER"],
    response: "The folder ties names, plans, and motive more tightly together.",
    look: "A folder of papers sits in the safe.",
    add_flags: ["tricia_folder_found"],
    advance_minutes: 5
  ),
  step(
    location: "Portman Street",
    objective: "Collect Tricia's clothes as evidence.",
    commands: ["TAKE CLOTHES"],
    response: "You collect the clothes. They will matter when testimony starts to shift.",
    look: "The clothes are folded nearby.",
    add_items: ["tricia_clothes"],
    advance_minutes: 2
  ),
  step(
    location: "Portman Street",
    objective: "Question Mrs. Jones.",
    commands: ["QUESTION MRS JONES", "ASK MRS JONES"],
    response: "Mrs. Jones finally cracks and confesses enough to move the case forward.",
    look: "Mrs. Jones looks like someone who has been carrying too much for too long.",
    add_flags: ["mrs_jones_confessed"],
    advance_minutes: 8,
    require_flags: ["tricia_folder_found"]
  ),
  step(
    location: "Scotland Yard",
    objective: "Give the recovered clothes to Lestrade.",
    commands: ["GIVE CLOTHES TO LESTRADE", "LESTRADE TAKE CLOTHES"],
    response: "Lestrade takes custody of the clothes and starts to see how your theory is knitting together.",
    look: "Scotland Yard hums with clerks, boots, and bad guesses.",
    add_flags: ["clothes_logged"],
    remove_items: ["tricia_clothes"],
    advance_minutes: 5,
    require_flags: ["mrs_jones_confessed"]
  ),
  step(
    location: "Basil's House",
    objective: "Put on the disguises before entering Basil's place.",
    commands: ["WEAR DISGUISES"],
    response: "You assume a new identity and approach Basil's house without announcing Holmes.",
    look: "This is the moment the disguise kit was meant for.",
    add_flags: ["disguised_for_basil"],
    absolute_time: "Tue 17:30",
    require_items: ["disguises"]
  ),
  step(
    location: "Basil's House",
    objective: "Search for the first note.",
    commands: ["LOOK NOTE", "LOOK FOR NOTE"],
    response: "The first note sharpens the motive: hidden plans, money, and leverage.",
    look: "Basil's house feels like a stage set built over panic.",
    add_flags: ["first_plan_note_found"],
    advance_minutes: 5,
    require_flags: ["disguised_for_basil"]
  ),
  step(
    location: "Basil's House",
    objective: "Search for the singed note.",
    commands: ["LOOK SINGED NOTE", "TAKE SINGED NOTE"],
    response: "The singed note is damaged, but not beyond use. It points toward the sale of the plans.",
    look: "A partly ruined scrap of paper waits where only a careful search would find it.",
    add_items: ["singed_note"],
    add_flags: ["singed_note_found"],
    advance_minutes: 5
  ),
  step(
    location: "Basil's House",
    objective: "Read the singed note.",
    commands: ["READ SINGED NOTE", "READ NOTE"],
    response: "The fragments are enough. Basil means to sell the stolen plans.",
    look: "The singed note is still legible in all the ways that matter.",
    add_flags: ["plans_sale_confirmed"],
    advance_minutes: 4,
    require_items: ["singed_note"]
  ),
  step(
    location: "Scotland Yard",
    objective: "Warn Lestrade that Basil is about to sell the plans.",
    commands: ["LESTRADE BASIL HAS THE PLANS", "TELL LESTRADE BASIL HAS THE PLANS"],
    response: "Lestrade finally moves with urgency. The case is no longer just murder; it is espionage.",
    look: "Lestrade is ready for action once you give him a target.",
    add_flags: ["lestrade_briefed"],
    advance_minutes: 4,
    require_flags: ["plans_sale_confirmed"]
  ),
  step(
    location: "Old Mill Road",
    objective: "Search the meeting place.",
    commands: ["LOOK", "SEARCH AREA"],
    response: "The meeting point is real. Basil is committed now, and so are you.",
    look: "Old Mill Road is quiet in the wrong way.",
    absolute_time: "Wed 15:30",
    add_flags: ["old_mill_checked"]
  ),
  step(
    location: "Old Mill Road",
    objective: "Wait for Basil's move.",
    commands: ["WAIT"],
    response: "The wait pays off. You pick up the final movement and know where the chase will end.",
    look: "You hide and watch the road.",
    advance_minutes: 20
  ),
  step(
    location: "Victoria Station",
    objective: "Get to Victoria Station before Basil escapes.",
    commands: ["GO TO VICTORIA STATION", "VICTORIA STATION", "HAIL CAB"],
    response: "You race to Victoria Station as the final net closes.",
    look: "Only speed matters now.",
    absolute_time: "Wed 17:55"
  ),
  step(
    location: "Victoria Station",
    objective: "Confront Basil Brown and finish the case.",
    commands: ["ARREST BASIL", "CONFRONT BASIL", "STOP BASIL"],
    response: "Basil Brown breaks at Victoria Station. With the murders, the blackmail, and the stolen plans laid bare, the case is finally solved.",
    look: "The station is crowded, loud, and perfect for a desperate escape attempt.",
    add_flags: ["case_solved"],
    advance_minutes: 5
  )
].freeze

class GameState
  attr_accessor :step_index, :time_minutes, :inventory, :flags

  def initialize
    @step_index = 0
    @time_minutes = START_OF_CASE
    @inventory = Set.new
    @flags = Set.new
  end

  def current_step
    STEPS[@step_index]
  end

  def solved?
    @flags.include?("case_solved")
  end

  def apply_step(step)
    if step.absolute_time
      @time_minutes = parse_time_spec(step.absolute_time)
    else
      @time_minutes += step.advance_minutes
    end
    step.add_items.each { |item| @inventory.add(item) }
    step.remove_items.each { |item| @inventory.delete(item) }
    step.add_flags.each { |flag| @flags.add(flag) }
    @step_index += 1
  end
end

def normalize_command(text)
  normalized = text.upcase.strip
  normalized = normalized.tr(".,-", "   ")
  normalized = normalized.gsub(/[^A-Z0-9' ]+/, " ")
  normalized = normalized.gsub(/\s+/, " ").strip
  exact_replacements = {
    "EXAMINE" => "LOOK",
    "INSPECT" => "LOOK",
    "SAY HELLO TO WATSON" => "HELLO WATSON",
    "HELLO, WATSON" => "HELLO WATSON",
    "TELL WATSON GO TO SCOTLAND YARD" => "WATSON GO TO SCOTLAND YARD",
    "WAIT UNTIL 1030" => "WAIT UNTIL 10 30",
    "WAIT UNTIL 230" => "WAIT UNTIL 2 30",
    "WAIT UNTIL 530" => "WAIT UNTIL 5 30",
    "WAIT UNTIL 330" => "WAIT UNTIL 3 30",
    "GO WEST" => "WEST",
    "GO EAST" => "EAST",
    "GO NORTH" => "NORTH",
    "GO SOUTH" => "SOUTH",
    "W" => "WEST",
    "E" => "EAST",
    "N" => "NORTH",
    "S" => "SOUTH",
    "INVENTORY" => "INV"
  }
  return exact_replacements[normalized] if exact_replacements.key?(normalized)

  {
    "GET " => "TAKE ",
    "PICK UP " => "TAKE ",
    "PUT ON " => "WEAR "
  }.each do |source, target|
    return target + normalized[source.length..] if normalized.start_with?(source)
  end
  normalized
end

def parse_time_spec(spec)
  match = /\A(MON|TUE|WED|THU)\s+(\d{1,2})[: ](\d{2})\z/.match(spec.upcase)
  raise ArgumentError, "Bad time spec: #{spec}" unless match

  day_name, hour, minute = match.captures
  day_index = DAY_NAMES.index(day_name.capitalize)
  (day_index * 24 * 60) + hour.to_i * 60 + minute.to_i
end

def format_time(minutes_since_monday)
  day_index = minutes_since_monday / (24 * 60)
  day_minutes = minutes_since_monday % (24 * 60)
  hour = day_minutes / 60
  minute = day_minutes % 60
  format("%s %02d:%02d", DAY_NAMES[day_index], hour, minute)
end

def render_help
  "Commands: type short adventure commands such as LOOK, TAKE LAMP, READ NOTE,\n" \
    "QUESTION BASIL, HAIL CAB, or WAIT. Utility commands: HELP, LOOK, INV, CASEBOOK, QUIT."
end

def render_status(state)
  step = state.current_step
  inventory = state.inventory.empty? ? "nothing" : state.inventory.to_a.sort.join(", ")
  "Time: #{format_time(state.time_minutes)}\n" \
    "Location: #{step.location}\n" \
    "Inventory: #{inventory}\n" \
    "Objective: #{step.objective}"
end

def render_casebook(state)
  "Casebook\n#{render_status(state)}\nThis reconstruction follows the original investigation's canonical path."
end

def render_intro
  "Sherlock Holmes\n" \
    "Ruby reconstruction of the Commodore 64 investigation.\n\n" \
    "This version preserves the case flow, the timed investigation beats, the disguises,\n" \
    "the evidence chain, and the command-driven feel of the original while using a modern CLI.\n" \
    "Type HELP if you want a quick command reminder.\n"
end

def command_matches?(step, command)
  step.commands.include?(command)
end

def missing_requirements(step, state)
  step.require_items.each do |item|
    return "You still need #{item} before that makes sense." unless state.inventory.include?(item)
  end
  step.require_flags.each do |flag|
    return "You are moving ahead of the evidence. Check the casebook and finish the current thread first." unless state.flags.include?(flag)
  end
  nil
end

def handle_command(state, raw_command)
  command = normalize_command(raw_command)
  return "Silence will not solve Leatherhead." if command.empty?
  return render_help if ["HELP", "?"].include?(command)
  if ["INV", "I"].include?(command)
    inventory = state.inventory.empty? ? "nothing" : state.inventory.to_a.sort.join(", ")
    return "You are carrying #{inventory}."
  end
  return render_casebook(state) if command == "CASEBOOK"
  raise SystemExit, 0 if ["QUIT", "EXIT"].include?(command)

  step = state.current_step
  requirement_message = missing_requirements(step, state)
  return requirement_message if requirement_message

  if command_matches?(step, command)
    state.apply_step(step)
    message = step.response
    return "#{message}\n\nCase closed at #{format_time(state.time_minutes)}." if state.solved?

    next_status = state.step_index < STEPS.length ? render_status(state) : ""
    return "#{message}\n\n#{next_status}"
  end

  return "#{step.look}\n\n#{render_status(state)}" if command == "LOOK"

  hint = step.objective.split(".").first
  "That does not move this lead forward. Current line of inquiry: #{hint}."
end

def run_self_test
  state = GameState.new
  STEPS.each do |step|
    response = handle_command(state, step.commands.first)
    raise "Empty response during self-test" if response.nil? || response.empty?
  end
  raise "Case did not resolve" unless state.solved?

  puts "Self-test passed."
  puts "Reached: #{format_time(state.time_minutes)}"
  0
end

def interactive
  state = GameState.new
  puts render_intro
  puts render_status(state)
  loop do
    print "\n> "
    raw_command = $stdin.gets
    break unless raw_command

    begin
      puts handle_command(state, raw_command)
    rescue SystemExit => e
      return e.status || 0
    end
  end
  0
end

def main(argv)
  options = { self_test: false }
  OptionParser.new do |parser|
    parser.banner = "Usage: sherlock_port.rb [--self-test]"
    parser.on("--self-test", "run the canonical walkthrough automatically") do
      options[:self_test] = true
    end
  end.parse!(argv)

  options[:self_test] ? run_self_test : interactive
end

exit(main(ARGV)) if $PROGRAM_NAME == __FILE__
