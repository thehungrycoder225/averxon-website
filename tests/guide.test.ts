import { describe, expect, it } from "vitest";
import { FEEDBACK, QUESTIONS, SOLUTIONS, recommend, summarize, type Answers } from "@/lib/guide";

const top = (a: Answers, words = "", f: Parameters<typeof recommend>[2] = []) => recommend(a, words, f)[0]!.solution.id;
const every: Answers[] = QUESTIONS.reduce<Answers[]>((all, q) => all.flatMap((a) => q.options.map((o) => ({ ...a, [q.id]: o.id }))), [{}]);

describe("project guide", () => {
  it("only refers to questions and options that exist", () => {
    for (const s of SOLUTIONS) for (const [q, o] of s.rules) expect(QUESTIONS.find((x) => x.id === q)?.options.some((x) => x.id === o), `${s.id}: ${q}=${o}`).toBe(true);
  });
  it("matches typical visitors", () => {
    expect(top({ who: "tourism", pain: "lost", users: "public", where: "phone", pace: "full" })).toBe("booking");
    expect(top({ who: "school", pain: "records", users: "students", where: "both", pace: "full" })).toBe("ledger");
    expect(top({ who: "school", pain: "track", users: "students", where: "phone", pace: "full" })).toBe("tracker");
    expect(top({ who: "gov", pain: "unseen", users: "public", where: "both", pace: "full" })).toBe("portal");
    expect(top({ who: "business", pain: "records", users: "staff", where: "desk", pace: "full" })).toBe("records");
    expect(top({ who: "me", pain: "engage", users: "players", where: "desk", pace: "full" })).toBe("game");
    expect(top({ who: "business", pain: "unsure", users: "staff", where: "desk", pace: "explore" })).toBe("checkup");
  });
  it("gives every possible visitor a reasoned answer", () => {
    for (const a of every) { const [first] = recommend(a); expect(first!.score).toBeGreaterThan(0); expect(first!.because.length).toBeGreaterThan(0); }
  });
  it("can recommend every solution to someone", () => {
    expect(new Set(every.map((a) => top(a)))).toEqual(new Set(SOLUTIONS.map((s) => s.id)));
  });
  it("listens to the visitor's own words, in English and Filipino, by how words start", () => {
    const a = { who: "business", pain: "unsure", users: "staff", where: "desk", pace: "full" };
    expect(top(a, "puro papel at listahan ang record namin")).toBe("records");
    const score = (w: string) => recommend(a, w).find((r) => r.solution.id === "booking")!.score;
    expect(score("recorder")).toBe(score(""));
  });
  it("never repeats what the visitor rejected, and respects each kind of feedback", () => {
    for (const a of every.filter((_, i) => i % 7 === 0)) {
      const id = top(a);
      expect(top(a, "", [{ about: id, id: "wrong" }])).not.toBe(id);
      const all = SOLUTIONS.slice(0, -1).map((s) => ({ about: s.id, id: "wrong" }));
      expect(top(a, "", all)).toBe(SOLUTIONS.at(-1)!.id);
    }
    const big = { who: "tourism", pain: "lost", users: "public", where: "desk", pace: "small" };
    expect(recommend(big, "", [{ about: "booking", id: "smaller" }])[0]!.solution.light).toBe(true);
    const dull = { who: "school", pain: "unseen", users: "students", where: "phone", pace: "full" };
    expect(recommend(dull, "", [{ about: "ledger", id: "fun" }, { about: "ledger", id: "wrong" }])[0]!.solution.playful).toBe(true);
    expect(FEEDBACK.map((f) => f.id)).toEqual(["smaller", "bigger", "phone", "fun", "wrong"]);
  });
  it("writes an editable summary", () => {
    const text = summarize({ who: "school", pain: "records" }, " grades ", SOLUTIONS[2]!);
    expect(text).toContain("Student ledger"); expect(text).toContain("A school or class"); expect(text).toContain("In my words: grades");
  });
});
