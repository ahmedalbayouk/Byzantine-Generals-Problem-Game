"use strict";
const $ = (id) => document.getElementById(id);
const icons = {
  map: '<path d="M3 21h18M4 20V9h4v3h3V8h3v4h3V9h3v11M3 9V4h2v2h2V4h2v5m7 0V4h2v2h2V4h2v5M10 21v-4a2 2 0 0 1 4 0v4"/>',
  book: '<path d="M3 4c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2zM12 6v14"/>',
  scroll:
    '<path d="M7 4h12a2 2 0 0 1 2 2v3h-5V6a2 2 0 0 1 2-2M7 4a2 2 0 0 0-2 2v11M16 9v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3h8a3 3 0 0 0 3 3"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4.3" ry="9"/><path d="M3 12h18"/>',
  reset: '<path d="M4 10a8 8 0 1 1 .9 6M4 4v6h6"/>',
  flag: '<path d="M5 21V3m0 2c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>',
  seal: '<path d="m12 2 8 4v6c0 5-5 8-8 10-3-2-8-5-8-10V6z"/><path d="m9 12 2 2 4-5"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  paper: '<path d="M5 3h10l4 4v14H5zM14 3v5h5"/>',
  ink: '<path d="M12 3c-2 5-7 8-7 12a7 7 0 0 0 14 0c0-4-5-7-7-12z"/>',
  size: '<path d="m3 18 5-13 5 13M5 14h6m4-3h6m-3 0v8"/>',
  order: '<path d="M4 6h16M4 12h11M4 18h8"/>',
  signature:
    '<path d="m4 16 10-10 4 4L8 20l-5 1zM14 6l2-2a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3l-2 2M11 21h10"/>',
  layout:
    '<rect x="3" y="4" width="18" height="6" rx="1"/><path d="M3 15h18M3 20h12"/>',
  hand: '<path d="M9 14V5a1.5 1.5 0 0 1 3 0v6-1a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v4c0 3-2 6-5 6h-2c-2 0-3-1-4-2l-5-6c-1-2 1-3 2-2z"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  swords:
    '<path d="M4 3l4 1 10 11-3 3L4 7zM14 18l4-4m-2 3 5 5M20 3l-4 1-3 4m-5 5-3 3 3 3 3-3M5 15l4 4m-3-2-4 5"/>',
};
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24">' + icons[k] + "</svg>";
const words = {
  en: {
    donateTitle: "Donate bitcoin to Aouf",
    donateIntro: "Your donation supports free Bitcoin workshops in Gaza.",
    lightningTitle: "Lightning",
    lightningHelp: "Paste this address into a wallet that supports BIP 353.",
    chainTitle: "Bitcoin on-chain",
    chainHelp: "Use the Bitcoin main network.",
    copy: "Copy address",
    copied: "Address copied",
    selectedText: "Address selected. Use your browser’s Copy command.",
    sample: "Example dispatch",
    brand: "Learning Arcade",
    help: "How to play",
    language: "العربية",
    title: "Byzantine Generals",
    sub: "Inspect ten dispatches, identify the malicious generals, and find the council’s final decision.",
    round: "Round",
    fresh: "New round",
    map: "Castle grounds",
    nrooms: "10 chambers",
    select: "Select a tower to inspect",
    unreviewed: "Unreviewed",
    approved: "Approved",
    flagged: "Flagged",
    rules: "Round rules",
    rulesIntro: "Every valid dispatch must follow all six rules.",
    paper: "Paper color",
    ink: "Ink color",
    size: "Order size",
    order: "Valid orders",
    signature: "Signature",
    layout: "Line order",
    orders: "Attack or Hold",
    full: "Full name",
    initial: "First initial + surname",
    orderFirst: "Order, then signature",
    signatureFirst: "Signature, then order",
    parchment: "Parchment",
    ivory: "Ivory",
    mist: "Blue mist",
    midnight: "Midnight blue",
    charcoal: "Charcoal",
    obsidian: "Obsidian",
    brown: "Walnut",
    navy: "Navy",
    forest: "Forest",
    white: "Warm white",
    gold: "Gold",
    silver: "Silver",
    center: "Final decision",
    council: "Council decision",
    locked: "Review all ten messages to unlock the final vote.",
    ready: "All ten messages reviewed. Choose the council’s order.",
    done: "The council has voted. Open the results to review the evidence.",
    reviewed: "Reviewed",
    decide: "Cast final vote",
    results: "View results",
    room: "Chamber",
    general: "General",
    dispatch: "Dispatch from",
    approve: "Approve message",
    flag: "Flag message",
    close: "Close",
    checkRules: "Compare with the round rules",
    inspect:
      "Check the paper, ink, order and signature against the round rules.",
    already: "Your verdict",
    attack: "Attack",
    hold: "Hold",
    advance: "Advance",
    retreat: "Retreat",
    scout: "Scout",
    voteIntro:
      "These are the recognized orders in the messages you approved. Choose the majority order from the valid messages.",
    tied: "Your approved orders are tied. Review your verdicts or choose the order you believe has a valid majority.",
    back: "Return to map",
    confirm: "Start new round",
    restartMsg:
      "Starting a new round replaces your current messages and verdicts.",
    how1: "Read the six rules. A new round draws ten new generals, assigns their hidden roles, and changes the message rules.",
    how2: "Select each tower. Compare the dispatch with the rules, then approve it or flag its sender. You can revisit any tower to change your verdict.",
    how3: "After reviewing all ten, choose Attack or Hold. The majority of the valid orders decides the round.",
    lesson: "Classroom model",
    lessonText:
      "In this puzzle, every malicious sender leaves a visible rule violation. Real Byzantine participants can send correctly formatted, conflicting messages to different peers. Agreement also depends on how participants exchange and compare messages.",
    play: "Return to game",
    win: "Council secured",
    end: "Council report",
    classified: "Correct message verdicts",
    yourVote: "Your vote",
    validMajority: "Valid majority",
    badTitle: "Malicious generals",
    good: "This dispatch followed every rule.",
    reviewedAs: "Your verdict",
    expected: "Expected",
    actual: "Received",
    missing: "Missing signature",
    none: "None",
    reasonPaper: "Wrong paper color",
    reasonInk: "Wrong ink color",
    reasonSize: "Wrong order size",
    reasonOrder: "Unrecognized order",
    reasonSignature: "Wrong signature",
    reasonLayout: "Wrong line order",
    finish: "Round complete",
    votes: "Valid votes",
    vote: "Final vote",
    names: "Names are signed in Latin script.",
    updated: "Verdict saved",
    gate: "Review progress",
    flagCount: "Generals flagged",
    access: "Open dispatch",
    exemplar: "Expected signature",
  },
  ar: {
    donateTitle: "تبرّع لعوف بالبيتكوين",
    donateIntro: "يدعم تبرعك ورش تعليم البيتكوين المجانية في غزة.",
    lightningTitle: "لايتنينغ",
    lightningHelp: "الصق هذا العنوان في محفظة تدعم BIP 353.",
    chainTitle: "شبكة بيتكوين الرئيسية",
    chainHelp: "استخدم شبكة بيتكوين الرئيسية للتحويل.",
    copy: "نسخ العنوان",
    copied: "تم نسخ العنوان",
    selectedText: "تم تحديد العنوان. اختر النسخ من قائمة المتصفح.",
    sample: "نموذج رسالة صحيحة",
    brand: "ألعاب عوف التعليمية",
    help: "طريقة اللعب",
    language: "English",
    title: "لعبة الجنرالات البيزنطيين",
    sub: "افحص عشر رسائل، واكتشف الجنرالات المخادعين، واستنتج قرار المجلس النهائي.",
    round: "الجولة",
    fresh: "جولة جديدة",
    map: "خريطة القلعة",
    nrooms: "١٠ غرف",
    select: "اختر برجًا لفحص رسالته",
    unreviewed: "لم تُفحص",
    approved: "مقبولة",
    flagged: "مشبوهة",
    rules: "قواعد الجولة",
    rulesIntro: "يجب أن تلتزم كل رسالة صحيحة بالقواعد الست.",
    paper: "لون الورق",
    ink: "لون الحبر",
    size: "حجم نص الأمر",
    order: "الأوامر المقبولة",
    signature: "التوقيع",
    layout: "ترتيب السطور",
    orders: "هجوم أو انتظار",
    full: "الاسم الكامل",
    initial: "أول حرف واسم العائلة",
    orderFirst: "الأمر ثم التوقيع",
    signatureFirst: "التوقيع ثم الأمر",
    parchment: "رقّ ذهبي",
    ivory: "عاجي",
    mist: "أزرق ضبابي",
    midnight: "أزرق ليلي",
    charcoal: "فحمي",
    obsidian: "أسود بركاني",
    brown: "بني جوزي",
    navy: "كحلي",
    forest: "أخضر غابي",
    white: "أبيض دافئ",
    gold: "ذهبي",
    silver: "فضي",
    center: "القرار النهائي",
    council: "قرار المجلس",
    locked: "افحص الرسائل العشر لفتح التصويت النهائي.",
    ready: "اكتمل فحص الرسائل العشر. اختر أمر المجلس.",
    done: "انتهى التصويت. افتح النتائج لمراجعة الأدلة.",
    reviewed: "الرسائل المفحوصة",
    decide: "التصويت النهائي",
    results: "عرض النتائج",
    room: "الغرفة",
    general: "الجنرال",
    dispatch: "رسالة الجنرال",
    approve: "قبول الرسالة",
    flag: "تحديد رسالة مشبوهة",
    close: "إغلاق",
    checkRules: "قارن الرسالة بقواعد الجولة",
    inspect: "قارن الورق والحبر والأمر والتوقيع بقواعد الجولة.",
    already: "تقييمك الحالي",
    attack: "هجوم",
    hold: "انتظار",
    advance: "تقدّم",
    retreat: "انسحاب",
    scout: "استطلاع",
    voteIntro:
      "هذه حصيلة الأوامر المعروفة في الرسائل التي قبلتها. اختر الأمر الذي تعتقد أن أغلبية الرسائل الصحيحة تحمله.",
    tied: "تعادلت الأوامر في الرسائل التي قبلتها. راجع تقييمك أو اختر الأمر الذي تعتقد أنه حصل على أغلبية صحيحة.",
    back: "العودة إلى الخريطة",
    confirm: "بدء جولة جديدة",
    restartMsg: "ستستبدل الجولة الجديدة الرسائل الحالية وتقييماتك.",
    how1: "اقرأ القواعد الست. في كل جولة يُختار عشرة جنرالات جدد عشوائيًا، وتُوزَّع أدوارهم سرًّا وتتغيّر قواعد الرسائل.",
    how2: "اختر كل برج وقارن رسالته بالقواعد. اقبلها أو حدّدها كمشبوهة. يمكنك العودة لأي برج لتعديل تقييمك.",
    how3: "بعد فحص الرسائل العشر، اختر هجومًا أو انتظارًا. أغلبية الأوامر الصحيحة تحدّد قرار المجلس.",
    lesson: "النموذج التعليمي",
    lessonText:
      "في هذه اللعبة تترك كل رسالة خادعة مخالفة يمكن اكتشافها. في مسألة الجنرالات البيزنطيين الحقيقية، قد يرسل المشارك رسائل سليمة الشكل لكنها متناقضة إلى أطراف مختلفة. يعتمد الاتفاق أيضًا على كيفية تبادل المشاركين للرسائل ومقارنتها.",
    play: "العودة إلى اللعبة",
    win: "نجح المجلس",
    end: "تقرير المجلس",
    classified: "الرسائل المصنّفة بصورة صحيحة",
    yourVote: "قرارك",
    validMajority: "قرار الأغلبية الصحيحة",
    badTitle: "الجنرالات المخادعون",
    good: "التزمت هذه الرسالة بجميع القواعد.",
    reviewedAs: "تقييمك",
    expected: "المطلوب",
    actual: "الوارد",
    missing: "التوقيع مفقود",
    none: "لا يوجد",
    reasonPaper: "لون الورق مخالف",
    reasonInk: "لون الحبر مخالف",
    reasonSize: "حجم النص مخالف",
    reasonOrder: "أمر غير معتمد",
    reasonSignature: "توقيع غير صحيح",
    reasonLayout: "ترتيب السطور مخالف",
    finish: "اكتملت الجولة",
    votes: "الأصوات الصحيحة",
    vote: "التصويت النهائي",
    names: "تُكتَب التواقيع بالحروف اللاتينية.",
    updated: "حُفظ التقييم",
    gate: "تقدّم الفحص",
    flagCount: "عدد المشتبه بهم",
    access: "فتح رسالة",
    exemplar: "التوقيع المطلوب",
  },
};
const wide = [
  [239, 74],
  [401, 74],
  [504, 113],
  [552, 189],
  [493, 257],
  [401, 304],
  [239, 304],
  [147, 257],
  [88, 189],
  [136, 113],
];
const slim = [
  [131, 64],
  [270, 64],
  [330, 125],
  [342, 208],
  [324, 287],
  [268, 353],
  [132, 353],
  [76, 287],
  [58, 208],
  [70, 125],
];
let lang = "en",
  round = Council.makeRound(),
  modal = null,
  selected = 0;
try {
  const saved = JSON.parse(sessionStorage.getItem("aouf-council-v1"));
  if (
    saved &&
    Array.isArray(saved.round?.messages) &&
    saved.round.messages.length === 10 &&
    Array.isArray(saved.round.marks) &&
    saved.round.marks.length === 10
  ) {
    round = saved.round;
    round.names = Council.roundNames(round);
    lang = saved.lang === "ar" ? "ar" : "en";
  }
} catch {}
const t = (k) => words[lang][k];
const num = (n) =>
  String(n).replace(/\d/g, (d) => (lang === "ar" ? "٠١٢٣٤٥٦٧٨٩"[+d] : d));
const pad = (n) => num(String(n).padStart(2, "0"));
const px = (n) => num(n) + (lang === "ar" ? " بكسل" : " px");
const nameFor = (i) =>
  lang === "ar" ? Council.arabicNames[round.names[i]] : round.names[i].split(" ")[0];
const fullName = (i) => '<bdi dir="ltr">' + round.names[i] + "</bdi>";
const swatch = (k) =>
  '<i class="swatch" style="background:' + Council.colors[k] + '"></i>' + t(k);
const countMarks = () => ({
  seen: round.marks.filter(Boolean).length,
  bad: round.marks.filter((x) => x === "flagged").length,
});
function save() {
  try {
    sessionStorage.setItem("aouf-council-v1", JSON.stringify({ round, lang }));
  } catch {}
}
function rulesHtml(i) {
  const r = round.rules,
    signature =
      i === undefined
        ? t(r.signature)
        : "<bdi>" + Council.signature(round.names[i], r.signature) + "</bdi>";
  const vals = {
    paper: swatch(r.paper),
    ink: swatch(r.ink),
    size: px(r.size),
    order: t("orders"),
    signature,
    layout: t(r.layout),
  };
  return Object.entries(vals)
    .map(
      ([k, v]) =>
        '<div class="rrow"><dt>' +
        icon(k) +
        t(k) +
        '</dt><dd><span class="rowvalue">' +
        v +
        "</span></dd></div>",
    )
    .join("");
}
function roomHtml(i) {
  const [x, y] = wide[i],
    [mx, my] = slim[i],
    mark = round.marks[i] || "unreviewed";
  const badge =
    mark === "unreviewed"
      ? "<b>" + pad(i + 1) + "</b>"
      : icon(mark === "approved" ? "check" : "flag");
  return (
    '<button class="room ' +
    mark +
    '" data-room="' +
    i +
    '" style="--x:' +
    (x / 640) * 100 +
    "%;--y:" +
    ((y + 8) / 348) * 100 +
    "%;--mx:" +
    mx / 4 +
    "%;--my:" +
    ((my + 8) / 394) * 100 +
    '%" aria-label="' +
    t("access") +
    " · " +
    round.names[i] +
    " · " +
    t(mark) +
    '">' +
    badge +
    nameFor(i) +
    "</button>"
  );
}
function render() {
  for (const id of ["donateTitle","donateIntro","lightningTitle","lightningHelp","chainTitle","chainHelp"]) $(id).textContent=t(id);
  for (const wallet of ["lightning","chain"]) {
    const button=$(wallet+"Copy");
    button.textContent=t("copy");
    button.setAttribute("aria-label", t("copy")+" · "+t(wallet+"Title"));
  }
  $("copyStatus").textContent="";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t("title") + " · Aouf";
  const texts = {
    brand: "brand",
    title: "title",
    sub: "sub",
    mapTitle: "map",
    mapCount: "nrooms",
    ruleTitle: "rules",
    rulesIntro: "rulesIntro",
    councilTitle: "council",
    reviewLabel: "reviewed",
  };
  for (const [id, k] of Object.entries(texts)) $(id).textContent = t(k);
  $("help").innerHTML = icon("book") + t("help");
  $("language").innerHTML = icon("globe") + t("language");
  $("new").innerHTML = icon("reset") + t("fresh");
  $("round").textContent = t("round") + " " + pad(round.number);
  $("mapIcon").innerHTML = icon("map");
  $("ruleIcon").innerHTML = icon("scroll");
  $("councilIcon").innerHTML = icon("seal");
  $("mapRooms").innerHTML = round.names.map((_, i) => roomHtml(i)).join("");
  $("keep").innerHTML = icon("flag") + t("center");
  $("selectHint").innerHTML = icon("hand") + t("select");
  $("legend").innerHTML = ["unreviewed", "approved", "flagged"]
    .map((k) => '<span><i class="dot ' + k + '"></i>' + t(k) + "</span>")
    .join("");
  $("rules").innerHTML = rulesHtml();
  $("sampleLabel").textContent = t("sample") + " · Robin Stone";
  $("samplePaper").innerHTML = dispatchHtml({
    ...round.rules,
    order: "hold",
    signature: Council.signature("Robin Stone", round.rules.signature),
  });
  const { seen } = countMarks(),
    canVote = seen === 10;
  $("decisionHint").textContent = t(
    round.decision
      ? "done"
      : seen < 10
        ? "locked"
        : "ready",
  );
  $("reviewCount").textContent = num(seen) + " / " + num(10);
  $("segments").innerHTML = round.marks
    .map((k) => '<i class="' + (k || "") + '"></i>')
    .join("");
  $("decide").disabled = !round.decision && !canVote;
  $("decide").innerHTML =
    icon(round.decision ? "scroll" : canVote ? "flag" : "lock") +
    t(round.decision ? "results" : "decide");
  $("close").innerHTML = icon("close");
  $("close").setAttribute("aria-label", t("close"));
}
const action = (id, label, ic, cl = "outline") =>
  '<button type="button" class="btn ' +
  cl +
  '" data-action="' +
  id +
  '">' +
  (ic ? icon(ic) : "") +
  t(label) +
  "</button>";
const title = (s) => '<h2 class="dialogtitle" id="modalTitle">' + s + "</h2>";
const intro = (s) => '<p class="modalintro">' + s + "</p>";
const tallyHtml = (v) =>
  '<div class="tallies">' +
  ["attack", "hold"]
    .map((k) => "<div>" + t(k) + "<b>" + num(v[k]) + "</b></div>")
    .join("") +
  "</div>";
const row = (k, v) =>
  '<div class="rrow"><dt>' + t(k) + "</dt><dd>" + v + "</dd></div>";
function describeFault(i, k) {
  const m = round.messages[i],
    r = round.rules;
  let expected, actual, reason;
  if (k === "signature" || k === "missing") {
    expected = Council.signature(round.names[i], r.signature);
    actual = m.signature || t("none");
    reason = k === "missing" ? "missing" : "reasonSignature";
  } else if (k === "size") {
    expected = px(r.size);
    actual = px(m.size);
    reason = "reasonSize";
  } else {
    expected = k === "order" ? t("orders") : t(r[k]);
    actual = t(m[k]);
    reason = {
      paper: "reasonPaper",
      ink: "reasonInk",
      order: "reasonOrder",
      layout: "reasonLayout",
    }[k];
  }
  return (
    t(reason) +
    ". " +
    t("expected") +
    " · " +
    expected +
    " / " +
    t("actual") +
    " · " +
    actual
  );
}
function dispatchHtml(m) {
  const order =
    '<strong class="order" style="font-size:' +
    m.size +
    'px">' +
    t(m.order) +
    "</strong>";
  const sign = '<span class="signed">' + m.signature + "</span>";
  return (
    '<div class="dispatch" style="background:' +
    Council.colors[m.paper] +
    ";color:" +
    Council.colors[m.ink] +
    '">' +
    (m.layout === "orderFirst" ? order + sign : sign + order) +
    "</div>"
  );
}
function messageHtml(i) {
  const m = round.messages[i];
  let html =
    title(t("dispatch") + " " + fullName(i)) +
    intro(t("inspect")) +
    dispatchHtml(m) +
    '<div class="observed"><span>' +
    t("paper") +
    " · " +
    swatch(m.paper) +
    "</span><span>" +
    t("ink") +
    " · " +
    swatch(m.ink) +
    "</span><span>" +
    t("size") +
    " · " +
    px(m.size) +
    "</span></div>";
  html +=
    '<details class="protocol"><summary>' +
    t("checkRules") +
    "</summary><dl>" +
    rulesHtml(i) +
    "</dl></details>";
  if (round.marks[i])
    html +=
      '<p class="muted">' + t("already") + " · " + t(round.marks[i]) + "</p>";
  if (round.decision) {
    const errs = Council.grade(round).errors[i];
    html +=
      '<p class="notice">' +
      (errs.length
        ? errs.map((k) => describeFault(i, k)).join(" ")
        : t("good")) +
      '</p><div class="modalactions">' +
      action("back", "back") +
      "</div>";
  } else
    html +=
      '<div class="modalactions">' +
      action("approve", "approve", "check", "success") +
      action("flag", "flag", "flag", "danger") +
      "</div>";
  return html;
}
function show(type, i) {
  modal = type;
  if (i !== undefined) selected = i;
  let html = "",
    label = t("round") + " " + pad(round.number);
  if (type === "message") {
    label += " / " + t("room") + " " + pad(selected + 1);
    html = messageHtml(selected);
  }
  if (type === "help") {
    html =
      title(t("help")) +
      '<ol class="steps">' +
      ["how1", "how2", "how3"].map((k) => "<li>" + t(k) + "</li>").join("") +
      '</ol><details class="protocol"><summary>' +
      t("lesson") +
      '</summary><p style="margin-top:8px">' +
      t("lessonText") +
      '</p></details><div class="modalactions">' +
      action("back", "play", null, "gold") +
      "</div>";
  }
  if (type === "restart") {
    html =
      title(t("fresh")) +
      intro(t("restartMsg")) +
      '<div class="modalactions">' +
      action("back", "back") +
      action("start", "confirm", "reset", "gold") +
      "</div>";
  }
  if (type === "gate") {
    const { seen, bad } = countMarks();
    html =
      title(t("gate")) +
      intro(t("locked")) +
      "<dl>" +
      row("reviewed", num(seen) + " / " + num(10)) +
      row("flagCount", num(bad)) +
      '</dl><div class="modalactions">' +
      action("back", "back") +
      "</div>";
  }
  if (type === "vote") {
    const v = Council.tally(round, (i) => round.marks[i] === "approved");
    html =
      title(t("vote")) +
      intro(t("voteIntro")) +
      tallyHtml(v) +
      (v.attack === v.hold ? '<p class="notice">' + t("tied") + "</p>" : "") +
      '<div class="modalactions">' +
      action("attack", "attack", "swords", "gold") +
      action("hold", "hold", "seal", "gold") +
      '</div><div class="modalactions">' +
      action("back", "back") +
      "</div>";
  }
  if (type === "result") {
    const g = Council.grade(round);
    label += " / " + t("finish");
    html =
      title(t(g.won ? "win" : "end")) +
      "<dl>" +
      row("classified", num(g.correct) + " / " + num(10)) +
      row("yourVote", t(round.decision)) +
      row("validMajority", t(g.answer)) +
      '</dl><h3 style="margin-top:15px">' +
      t("votes") +
      "</h3>" +
      tallyHtml(g.votes) +
      "<h3>" +
      t("badTitle") +
      '</h3><ul class="resultlist">' +
      g.errors
        .map((errors, j) =>
          errors.length
            ? "<li><strong>" +
              fullName(j) +
              "</strong>" +
              describeFault(j, errors[0]) +
              "</li>"
            : "",
        )
        .join("") +
      '</ul><div class="modalactions">' +
      action("back", "back") +
      action("start", "fresh", "reset", "gold") +
      "</div>";
  }
  $("dialogLabel").textContent = label;
  $("dialogContent").innerHTML = html;
  $("dialog").setAttribute("aria-labelledby", "modalTitle");
  if (!$("dialog").open) $("dialog").showModal();
  $("dialog").scrollTop = 0;
}
function nextRound() {
  round = Council.makeRound(round.number + 1, round);
  save();
  render();
  $("status").textContent = "";
  if ($("dialog").open) $("dialog").close();
}
function council() {
  const { seen } = countMarks();
  show(round.decision ? "result" : seen === 10 ? "vote" : "gate");
}
document.querySelector(".wallet-grid").addEventListener("click", async event => {
  const button=event.target.closest("button[data-wallet]");
  if (!button) return;
  const wallet=button.dataset.wallet;
  const address=$(wallet+"Address");
  try {
    await navigator.clipboard.writeText(address.textContent);
    $("copyStatus").textContent=t("copied")+" · "+t(wallet+"Title");
  } catch {
    const range=document.createRange();
    range.selectNodeContents(address);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $("copyStatus").textContent=t("selectedText");
  }
});
$("help").onclick = () => show("help");
$("close").onclick = () => $("dialog").close();
$("dialog").onclose = () => {
  modal = null;
};
$("language").onclick = () => {
  lang = lang === "en" ? "ar" : "en";
  save();
  render();
  $("status").textContent = "";
};
$("new").onclick = () => {
  if (!round.decision && countMarks().seen) show("restart");
  else nextRound();
};
$("keep").onclick = council;
$("decide").onclick = council;
$("mapRooms").onclick = (e) => {
  const room = e.target.closest("[data-room]");
  if (room) show("message", Number(room.dataset.room));
};
$("dialogContent").onclick = (e) => {
  const cmd = e.target.closest("[data-action]")?.dataset.action;
  if (!cmd) return;
  if (cmd === "back") {
    $("dialog").close();
    return;
  }
  if (cmd === "start") {
    nextRound();
    return;
  }
  if (
    (cmd === "approve" || cmd === "flag") &&
    modal === "message" &&
    !round.decision
  ) {
    const i = selected;
    round.marks[i] = cmd === "approve" ? "approved" : "flagged";
    save();
    $("dialog").close();
    render();
    const { bad } = countMarks();
    $("status").textContent =
      t("updated") +
      " · " +
      nameFor(i) +
      " · " +
      t(round.marks[i]) +
      " · " +
      t("flagCount") +
      " " +
      num(bad);
    document
      .querySelector('[data-room="' + i + '"]')
      .focus({ preventScroll: true });
    return;
  }
  if (
    (cmd === "attack" || cmd === "hold") &&
    modal === "vote" &&
    !round.decision
  ) {
    const { seen } = countMarks();
    if (seen !== 10) return;
    round.decision = cmd;
    save();
    render();
    $("status").textContent = "";
    show("result");
  }
};
render();
save();
