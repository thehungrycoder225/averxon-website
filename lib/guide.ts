/**
 * Rule-based project guide. No AI service and no network: every recommendation is a sum of visible rules,
 * and the reasons shown to the visitor are the rules that fired. Edit questions, solutions and weights here.
 */
export type Kind = "a game" | "a website" | "a system" | "something new";
export interface Option { id: string; label: string }
export interface Question { id: string; ask: string; options: Option[] }

export const QUESTIONS: Question[] = [
  { id: "who", ask: "First, who is this for?", options: [
    { id: "school", label: "A school or class" }, { id: "business", label: "A business or shop" },
    { id: "tourism", label: "A resort or tourism group" }, { id: "gov", label: "A local government office" },
    { id: "community", label: "A community or organization" }, { id: "me", label: "Just me" } ] },
  { id: "pain", ask: "What bothers you most right now?", options: [
    { id: "lost", label: "Requests or orders get lost" }, { id: "records", label: "Records are on paper or in spreadsheets" },
    { id: "unseen", label: "People cannot find us or our information" }, { id: "track", label: "We cannot tell who is where, or what is done" },
    { id: "engage", label: "People are bored, or our story is not being told" }, { id: "unsure", label: "I only know something has to change" } ] },
  { id: "users", ask: "Who would use it most?", options: [
    { id: "staff", label: "Our own team" }, { id: "public", label: "Customers or the public" },
    { id: "students", label: "Students or members" }, { id: "players", label: "Players or visitors" } ] },
  { id: "where", ask: "Where would they use it?", options: [
    { id: "phone", label: "Mostly on phones" }, { id: "desk", label: "Mostly on computers" },
    { id: "both", label: "Both" }, { id: "onsite", label: "At an event or a place" } ] },
  { id: "pace", ask: "How big a step feels right?", options: [
    { id: "small", label: "A small first step" }, { id: "full", label: "A complete solution" }, { id: "explore", label: "I am just exploring" } ] },
];

export type Answers = Record<string, string>;
type Rule = [question: string, option: string, points: number];
export interface Solution {
  id: string; title: string; kind: Kind; what: string; first: string;
  example?: { label: string; href: string }; rules: Rule[]; words: string[]; light?: boolean; mobile?: boolean; playful?: boolean;
}

export const SOLUTIONS: Solution[] = [
  { id: "booking", title: "Booking and request system", kind: "a system", mobile: true,
    what: "One place where requests arrive, get checked against your rules, and never slip through a chat thread.",
    first: "List every way a request reaches you today, for one week.",
    rules: [["pain", "lost", 6], ["who", "tourism", 3], ["who", "business", 3], ["users", "public", 2], ["pace", "full", 1]],
    words: ["book", "reserv", "order", "request", "appointment", "customer", "resort", "room", "benta", "chat", "messenger"] },
  { id: "records", title: "Records and reports system", kind: "a system",
    what: "Your paper and spreadsheets become shared records, with the right people seeing the right things.",
    first: "Pick the one record you look up most, and show us how you find it now.",
    rules: [["pain", "records", 6], ["who", "gov", 2], ["who", "business", 2], ["users", "staff", 3], ["where", "desk", 2], ["pace", "full", 1]],
    words: ["record", "excel", "spreadsheet", "paper", "logbook", "inventory", "stock", "report", "listahan", "papel", "file"] },
  { id: "ledger", title: "Student ledger and progress portal", kind: "a system", mobile: true,
    what: "Students see their own scores, status and feedback, and teachers stop answering the same question all day.",
    first: "Bring one class list and one grading sheet, with names removed.",
    example: { label: "TALA, our student ledger in progress", href: "/#tala" },
    rules: [["who", "school", 4], ["users", "students", 4], ["pain", "records", 3], ["where", "both", 1]],
    words: ["grade", "score", "student", "class", "teacher", "grado", "estudyante", "rubric"] },
  { id: "tracker", title: "Live activity tracker", kind: "a system", mobile: true,
    what: "People check in from their phones, and your team sees what is done and who is where on one screen.",
    first: "Walk us through your last activity, from sign-up to everyone home safe.",
    example: { label: "OffCams, our check-in map in progress", href: "/#offcams" },
    rules: [["pain", "track", 7], ["who", "school", 1], ["who", "community", 1], ["users", "students", 1], ["users", "staff", 1], ["where", "phone", 2], ["where", "onsite", 2]],
    words: ["track", "attendance", "check in", "check-in", "location", "gps", "event", "monitor", "saan"] },
  { id: "website", title: "Website you can edit yourself", kind: "a website", light: true, mobile: true,
    what: "A fast, clear site people can find, that your own team can update without calling anyone.",
    first: "Write the three questions people ask you most.",
    example: { label: "This website", href: "/" },
    rules: [["pain", "unseen", 6], ["pain", "unsure", 1], ["who", "business", 2], ["who", "me", 3], ["who", "tourism", 2], ["users", "public", 2], ["pace", "small", 2]],
    words: ["website", "page", "find", "google", "online", "menu", "portfolio", "hanap"] },
  { id: "portal", title: "Public information portal", kind: "a website", mobile: true,
    what: "Services, documents and public information in one open place that people can search and trust.",
    first: "Choose the five documents or services the public asks for most.",
    example: { label: "BetterMarinduque, our civic portal in progress", href: "/#bettermarinduque" },
    rules: [["who", "gov", 5], ["who", "community", 3], ["pain", "unseen", 4], ["users", "public", 3]],
    words: ["public", "transparen", "service", "citizen", "barangay", "lgu", "municip", "budget", "ordinance"] },
  { id: "story", title: "Interactive story or exhibit", kind: "something new", playful: true, mobile: true,
    what: "Your history, place or product told as something people explore, on the web or at an event.",
    first: "Tell us the one story you wish every visitor knew.",
    example: { label: "The 3D journey on our home page", href: "/#idea" },
    rules: [["pain", "engage", 5], ["who", "tourism", 2], ["who", "community", 2], ["who", "gov", 1], ["users", "players", 2], ["where", "onsite", 3]],
    words: ["story", "heritage", "culture", "museum", "exhibit", "history", "tour", "kwento", "kultura"] },
  { id: "game", title: "Original game", kind: "a game", playful: true,
    what: "A game built around your story or our folklore, from first prototype to something people play.",
    first: "Describe one minute of play: what the player does, and why it is hard.",
    example: { label: "Our games", href: "/games" },
    rules: [["pain", "engage", 4], ["users", "players", 5], ["who", "me", 1], ["who", "school", 1], ["pace", "full", 1]],
    words: ["game", "play", "laro", "myth", "character", "bakunawa", "level"] },
  { id: "learning", title: "Learning game for students", kind: "a game", playful: true, mobile: true,
    what: "Lessons turned into quests with goals, feedback and badges, tested with your own students.",
    first: "Choose the one topic your students find hardest.",
    rules: [["who", "school", 3], ["pain", "engage", 5], ["users", "students", 3], ["where", "phone", 1]],
    words: ["learn", "lesson", "quiz", "quest", "training", "turo", "aral"] },
  { id: "checkup", title: "Digital checkup", kind: "something new", light: true,
    what: "A short visit where we follow one task from start to finish and tell you what to fix first, with or without software.",
    first: "Pick a normal working day we can observe.",
    rules: [["pain", "unsure", 7], ["pace", "explore", 4], ["pace", "small", 2], ["who", "gov", 1]],
    words: ["not sure", "no idea", "dont know", "don't know", "help", "advice", "ewan", "hindi ko alam"] },
];

export const FEEDBACK: Option[] = [
  { id: "smaller", label: "Too big for now" }, { id: "bigger", label: "We need more than that" }, { id: "phone", label: "It must work on phones" },
  { id: "fun", label: "Make it more engaging" }, { id: "wrong", label: "That is not the problem" },
];
export interface Feedback { about: string; id: string }
export interface Recommendation { solution: Solution; score: number; because: string[] }

const label = (q: string, o: string) => QUESTIONS.find((x) => x.id === q)?.options.find((x) => x.id === o)?.label ?? "";

/** Ranks every solution. Same answers always give the same order. */
export function recommend(answers: Answers, words = "", feedback: Feedback[] = []): Recommendation[] {
  const text = words.toLowerCase();
  return SOLUTIONS.map((solution) => {
    const fired = solution.rules.filter(([q, o]) => answers[q] === o).sort((a, b) => b[2] - a[2]);
    let score = fired.reduce((sum, r) => sum + r[2], 0);
    const heard = solution.words.filter((w) => new RegExp(`(^|[^\\p{L}])${w}`, "u").test(text));
    score += Math.min(heard.length, 2) * 3;
    const because = fired.slice(0, 2).map(([q, o]) => `You said “${label(q, o)}”`);
    if (heard[0]) because.push(`You mentioned “${heard[0]}”`);
    for (const f of feedback) {
      const same = f.about === solution.id;
      if (f.id === "wrong" && same) score -= 100;
      if (f.id === "smaller") { if (solution.light) { score += 12; because.unshift("It is a smaller first step"); } else if (same) score -= 5; }
      if (f.id === "bigger") score += solution.light ? -8 : same ? -4 : 2;
      if (f.id === "phone") { if (solution.mobile) { score += 4; because.unshift("It works well on phones"); } else score -= 4; }
      if (f.id === "fun") { if (solution.playful) { score += 10; because.unshift("It gives people something to do"); } else score -= 2; }
    }
    return { solution, score, because: [...new Set(because)].slice(0, 3) };
  }).sort((a, b) => b.score - a.score || SOLUTIONS.indexOf(a.solution) - SOLUTIONS.indexOf(b.solution));
}

/** The message placed in the contact form. The visitor can edit it before sending. */
export function summarize(answers: Answers, words: string, chosen: Solution): string {
  const lines = QUESTIONS.filter((q) => answers[q.id]).map((q) => `- ${q.ask.replace(/^First, w/, "W")} ${label(q.id, answers[q.id]!)}`);
  return [`Your guide suggested: ${chosen.title}.`, ...lines, words.trim() ? `In my words: ${words.trim()}` : ""].filter(Boolean).join("\n");
}
