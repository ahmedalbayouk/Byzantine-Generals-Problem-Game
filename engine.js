/* Game rules are independent of rendering and translation. */
"use strict";
const Council = (() => {
  // The first ten names retain the original chamber order for saved rounds.
  const arabicNames = {
    "Ada Vale": "آدا",
    "Basil Arden": "باسل",
    "Cyra Ames": "سيرا",
    "Dorian Reed": "دوريان",
    "Elara Grey": "إيلارا",
    "Felix Ward": "فيليكس",
    "Iris Hale": "آيريس",
    "Leon West": "ليون",
    "Mira Cole": "ميرا",
    "Theo Moss": "ثيو",
    "Amal Haddad": "أمل",
    "Zayd Nasser": "زيد",
    "Salma Faris": "سلمى",
    "Rami Hilal": "رامي",
    "Nora Mansour": "نورا",
    "Tariq Sami": "طارق",
    "Layla Saleh": "ليلى",
    "Omar Khalil": "عمر",
    "Hana Raad": "هناء",
    "Karim Asmar": "كريم",
    "Lina Barq": "لينا",
    "Sami Jaber": "سامي",
    "Rana Saber": "رنا",
    "Yusuf Eid": "يوسف",
    "Dima Darwish": "ديما",
    "Fadi Zein": "فادي",
    "Tala Zaki": "تالا",
    "Ali Rafi": "علي",
    "Hiba Nasir": "هبة",
    "Bilal Hamad": "بلال",
  };
  const namePool = Object.keys(arabicNames);
  const roomCount = 10;
  function roundNames(round) {
    return round.names ?? namePool.slice(0, roomCount);
  }
  const colors = {
    parchment: "#f1d5a6",
    ivory: "#faf5e6",
    mist: "#d6e6e7",
    midnight: "#233146",
    charcoal: "#282923",
    obsidian: "#262427",
    brown: "#472e24",
    navy: "#203858",
    forest: "#284838",
    white: "#fff7e7",
    gold: "#ffde9b",
    silver: "#d2e4f5",
  };
  const lights = ["parchment", "ivory", "mist"],
    darks = ["midnight", "charcoal", "obsidian"];
  const darkInk = ["brown", "navy", "forest"],
    lightInk = ["white", "gold", "silver"];
  const faults = [
    "paper",
    "ink",
    "size",
    "order",
    "signature",
    "missing",
    "layout",
  ];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  function shuffle(a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  }
  function newRules(previous) {
    let rules;
    do {
      const light = Math.random() < 0.65;
      rules = {
        paper: pick(light ? lights : darks),
        ink: pick(light ? darkInk : lightInk),
        size: pick([18, 24, 32]),
        signature: pick(["full", "initial"]),
        layout: pick(["orderFirst", "signatureFirst"]),
      };
    } while (
      previous &&
      Object.keys(rules).every((k) => rules[k] === previous[k])
    );
    return rules;
  }
  function signature(name, format) {
    const [first, last] = name.split(" ");
    return format === "full" ? name : first[0] + ". " + last;
  }
  function violations(message, rules, name) {
    const broken = [];
    for (const key of ["paper", "ink", "size", "layout"])
      if (message[key] !== rules[key]) broken.push(key);
    if (!["attack", "hold"].includes(message.order)) broken.push("order");
    if (!message.signature) broken.push("missing");
    else if (message.signature !== signature(name, rules.signature))
      broken.push("signature");
    return broken;
  }
  function makeRound(number = 1, prior = null) {
    const previousNames = prior ? roundNames(prior) : [];
    const available = namePool.filter(name => !previousNames.includes(name));
    const names = shuffle(available).slice(0, roomCount);
    const previousBad = prior ? prior.messages.map((message, i) =>
      violations(message, prior.rules, previousNames[i]).length > 0
    ) : [];
    const rules = newRules(prior?.rules);
    const maliciousCount = pick([1, 2, 3, 4]);
    const validCount = names.length - maliciousCount;
    const minimumMajority = Math.floor(validCount / 2) + 1;
    const majority = pick(["attack", "hold"]),
      count = minimumMajority + Math.floor(Math.random() * (validCount - minimumMajority)),
      other = majority === "attack" ? "hold" : "attack";
    const validVotes = shuffle([
      ...Array(count).fill(majority),
      ...Array(validCount - count).fill(other),
    ]);
    const ids = names.map((_, i) => i);
    let bad;
    do {
      bad = shuffle(ids).slice(0, maliciousCount);
    } while (prior && ids.every(i => bad.includes(i) === previousBad[i]));
    const faultTypes = shuffle(faults);
    const messages = names.map((name, i) => {
      const m = {
        ...rules,
        signature: signature(name, rules.signature),
        order: bad.includes(i) ? pick(["attack", "hold"]) : validVotes.pop(),
      };
      if (!bad.includes(i)) return m;
      const fault = faultTypes.pop();
      if (fault === "paper")
        m.paper = pick(
          (lights.includes(rules.paper) ? lights : darks).filter(
            (x) => x !== rules.paper,
          ),
        );
      if (fault === "ink")
        m.ink = pick(
          (darkInk.includes(rules.ink) ? darkInk : lightInk).filter(
            (x) => x !== rules.ink,
          ),
        );
      if (fault === "size")
        m.size = pick([18, 24, 32].filter((x) => x !== rules.size));
      if (fault === "order") m.order = pick(["scout", "retreat", "advance"]);
      if (fault === "signature")
        m.signature = signature(
          pick(names.filter((x) => x !== name)),
          rules.signature,
        );
      if (fault === "missing") m.signature = "";
      if (fault === "layout")
        m.layout =
          rules.layout === "orderFirst" ? "signatureFirst" : "orderFirst";
      return m;
    });
    return {
      number,
      names,
      rules,
      messages,
      marks: Array(10).fill(null),
      decision: null,
    };
  }
  function tally(round, predicate) {
    const result = { attack: 0, hold: 0 };
    round.messages.forEach((m, i) => {
      if (predicate(i) && Object.hasOwn(result, m.order)) result[m.order]++;
    });
    return result;
  }
  function grade(round) {
    const names = roundNames(round);
    const errors = round.messages.map((m, i) =>
      violations(m, round.rules, names[i]),
    );
    const votes = tally(round, (i) => !errors[i].length);
    const answer = votes.attack > votes.hold ? "attack" : "hold";
    const correct = round.marks.filter(
      (mark, i) => mark === (errors[i].length ? "flagged" : "approved"),
    ).length;
    return {
      errors,
      votes,
      answer,
      correct,
      won: correct === 10 && round.decision === answer,
    };
  }
  return { arabicNames, roundNames, colors, makeRound, violations, signature, tally, grade };
})();
if (typeof module !== "undefined") module.exports = Council;
