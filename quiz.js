const byId = id => document.getElementById(id);
const modes = {
  random: ["随机刷题", "全题库随机排序"],
  exam: ["期末模拟考试", "每单元四题 · 交卷后统一评分"],
  wrong: ["错题强化训练", "重新答对后移出错题本"],
  memory: ["速记背诵模式", "根据关键词回忆答案"]
};
function flatMap(items, convert) {
  return [].concat(...items.map(convert));
}

const bank = flatMap(units, (unit, u) => flatMap(unit.groups, (group, g) =>
  group.items.map(([sentence, answer, base, distractors, translation, tip], i) => ({
    id: [unit.number, group.number, i + 1].join("."),
    unit: unit.number, number: group.number, title: group.title, index: i + 1,
    keyword: clues[u][g][i], sentence, answer, base, translation, tip,
    choices: [answer, ...distractors.split("|")]
  }))
));
const itemsById = new Map(bank.map(item => [item.id, item]));
const recordsKey = "english-final.results.v1";
let mode, key, state, questions, count, records, revealed, summary;

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    byId("warning").hidden = false;
    return null;
  }
}

function write(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    byId("warning").hidden = false;
  }
}

function loadRecords() {
  const saved = read(recordsKey) || {};
  const results = {};
  for (const unit of units) {
    const savedRound = read("english-final.unit" + unit.number + ".v1");
    const answers = savedRound && savedRound.answers || [];
    bank.filter(item => item.unit === unit.number).forEach((item, i) => {
      const choice = saved[item.id] || answers[i];
      if (item.choices.includes(choice)) results[item.id] = choice;
    });
  }
  return results;
}

function record(item, answer) {
  records[item.id] = answer;
  write(recordsKey, records);
}

function wrongQuestions() {
  return bank.filter(item => records[item.id] && records[item.id] !== item.answer);
}

function shuffle(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function newRound() {
  let pool = bank.filter(item => item.unit === Number(mode));
  if (mode === "memory") pool = bank;
  if (mode === "random") pool = shuffle(bank);
  if (mode === "wrong") pool = shuffle(wrongQuestions());
  if (mode === "exam") {
    pool = flatMap(units, unit => unit.groups.map(group =>
      shuffle(bank.filter(q => q.unit === unit.number && q.number === group.number))[0]
    ));
  }
  return {
    current: 0, answers: [], submitted: false,
    ids: pool.map(item => item.id),
    orders: pool.map(item => shuffle(item.choices))
  };
}

function restoreRound() {
  const saved = read(key);
  if (!saved || !Array.isArray(saved.answers) || !Number.isInteger(saved.current)) return newRound();
  // Older unit sessions saved only the current question and selected words.
  if (!saved.ids && !modes[mode]) {
    const round = newRound();
    saved.ids = round.ids;
    saved.orders = round.orders;
  }
  if (!Array.isArray(saved.ids) || !Array.isArray(saved.orders) ||
      saved.current < 0 || saved.current >= saved.ids.length ||
      saved.answers.length > saved.ids.length || new Set(saved.ids).size !== saved.ids.length) return newRound();
  const valid = saved.ids.every((id, i) => {
    const item = itemsById.get(id);
    const order = saved.orders[i];
    return item && Array.isArray(order) && order.length === 4 && new Set(order).size === 4 &&
      order.every(word => item.choices.includes(word)) &&
      (saved.answers[i] == null || item.choices.includes(saved.answers[i]));
  });
  if (!valid) return newRound();
  if (mode === "wrong") {
    const remaining = saved.ids.filter((id, i) => !saved.answers[i]);
    const current = wrongQuestions().map(item => item.id);
    if (!remaining.length || remaining.sort().join() !== current.sort().join()) return newRound();
  }
  return saved;
}

function save() {
  write(key, state);
}

function showHome() {
  const done = Object.keys(records).length;
  byId("total").textContent = bank.length;
  byId("practiced").textContent = done;
  byId("mastered").textContent = bank.filter(q => records[q.id] === q.answer).length;
  byId("percent").textContent = Math.floor(100 * done / bank.length) + "%";
  byId("coverage").max = bank.length;
  byId("coverage").value = done;
  byId("wrongCount").textContent = "待强化 " + wrongQuestions().length + " 题 · 答对后移出错题本";
  document.title = "英语期末练习";
}

function showDialog(id) {
  const dialog = byId(id);
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
    document.body.classList.add("fallbackDialog");
    dialog.querySelector("button").focus();
  }
}

function closeDialog(id) {
  const dialog = byId(id);
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
  document.body.classList.remove("fallbackDialog");
}

function openMode() {
  mode = location.hash.slice(1);
  const unit = units.find(item => String(item.number) === mode);
  const home = !unit && !Object.prototype.hasOwnProperty.call(modes, mode);
  closeDialog("navigator");
  closeDialog("submission");
  closeDialog("resetDialog");
  byId("home").hidden = !home;
  byId("practice").hidden = home;
  byId("homeLink").hidden = home;
  byId("resetAll").hidden = !home;
  byId("map").hidden = home;
  byId("counter").hidden = home;
  records = loadRecords();
  if (Object.keys(records).length) write(recordsKey, records);
  window.scrollTo(0, 0);
  if (home) return showHome();
  key = "english-final." + (unit ? "unit" + unit.number : mode) + ".v1";
  const [name, title] = unit ? ["Unit " + unit.number, unit.title] : modes[mode];
  document.title = "英语期末练习 · " + name;
  byId("unitName").textContent = name;
  byId("unitTitle").textContent = title;
  byId("unitName").classList.toggle("modeName", !unit);
  const nav = byId("units");
  nav.hidden = !unit;
  nav.textContent = "";
  if (unit) {
    for (const entry of units) {
      const link = document.createElement("a");
      link.href = "#" + entry.number;
      link.textContent = "第 " + entry.number + " 单元";
      if (entry === unit) link.setAttribute("aria-current", "page");
      nav.appendChild(link);
    }
  }
  start(restoreRound());
}

function start(round) {
  state = round;
  questions = state.ids.map(id => itemsById.get(id));
  count = questions.length;
  revealed = false;
  summary = Boolean(state.submitted);
  byId("map").hidden = !count;
  byId("counter").hidden = !count;
  byId("progress").hidden = !count;
  byId("empty").hidden = Boolean(count);
  byId("resetRound").hidden = !count;
  byId("resetUnit").hidden = Boolean(modes[mode]);
  byId("resetUnit").textContent = "重置第 " + mode + " 单元";
  save();
  render();
}

function answerText(item) {
  return item.base ? item.base + " → " + item.answer : item.answer;
}

function renderFeedback(item, choice) {
  const right = choice === item.answer;
  const status = mode === "memory" ? "" : right ? "答对了 · " : choice ? "答错了 · " : "未作答 · ";
  byId("result").className = mode !== "memory" && !right ? "wrong" : "correct";
  byId("result").textContent = status + "正确答案 " + answerText(item);
  byId("translation").textContent = item.translation;
  byId("translation").parentElement.hidden = mode === "memory";
  byId("tip").textContent = item.tip;
}

function choose(word) {
  const item = questions[state.current];
  state.answers[state.current] = word;
  if (mode !== "exam") record(item, word);
  save();
  render();
  if (mode !== "exam") {
    byId("next").focus({preventScroll: true});
    byId("feedback").scrollIntoView({block: "nearest"});
  }
}

function renderChoices(item, choice) {
  const pending = mode === "exam" && !state.submitted;
  const options = byId("options");
  options.textContent = "";
  state.orders[state.current].forEach((word, i) => {
    const button = document.createElement("button");
    const letter = document.createElement("span");
    letter.textContent = "ABCD"[i];
    button.appendChild(letter);
    button.appendChild(document.createTextNode(word));
    button.disabled = !pending && Boolean(choice || state.submitted);
    if (pending) button.setAttribute("aria-pressed", String(word === choice));
    else if (button.disabled && word === item.answer) button.className = "correct";
    else if (word === choice) button.className = "wrong";
    button.onclick = () => choose(word);
    options.appendChild(button);
  });
}

function render() {
  const memory = mode === "memory";
  const exam = mode === "exam";
  const pending = exam && !state.submitted;
  const {current, answers} = state;
  const item = questions[current];
  const choice = answers[current];
  const done = answers.filter(Boolean).length;
  byId("counter").textContent = (summary ? count : current + 1) + " / " + count;
  byId("progress").max = count || 1;
  byId("progress").value = memory ? current + 1 : done;
  byId("exercise").hidden = !count || summary;
  byId("actions").hidden = !count || summary;
  byId("summary").hidden = !summary;
  if (!count) return;
  if (summary) {
    const correct = answers.filter((answer, i) => answer === questions[i].answer).length;
    byId("score").textContent = "答对 " + correct + " / " + count + " 题" +
      (exam ? " · " + Math.round(correct / count * 100) + " 分 · 未答 " + (count - done) + " 题" : "");
    byId("review").hidden = !answers.some((answer, i) => answer && answer !== questions[i].answer);
    byId("reviewAll").hidden = !exam;
    byId("restart").textContent = exam ? "重新组卷" : "再练一轮";
    return;
  }
  const parts = item.sentence.split("___");
  const label = parts.length === 3 ? "题 · 两空一组" : "空";
  const prefix = modes[mode] ? "第 " + item.unit + " 单元 · " : "";
  byId("label").textContent = prefix + "第 " + item.number + " 大题 · " + item.title + " · 第 " + item.index + " " + label;
  const sentence = byId("sentence");
  sentence.textContent = parts[0];
  for (const part of parts.slice(1)) {
    const blank = document.createElement("span");
    blank.setAttribute("aria-label", "blank");
    sentence.appendChild(blank);
    sentence.appendChild(document.createTextNode(part));
  }
  byId("recall").hidden = !memory;
  byId("options").hidden = memory;
  if (memory) {
    byId("keyword").textContent = item.keyword;
    byId("meaning").textContent = item.translation;
    byId("reveal").textContent = revealed ? "隐藏答案" : "显示答案";
    byId("reveal").setAttribute("aria-expanded", String(revealed));
  } else {
    renderChoices(item, choice);
  }
  const show = memory ? revealed : !pending && Boolean(choice || state.submitted);
  byId("feedback").hidden = !show;
  if (show) renderFeedback(item, choice);
  byId("previous").disabled = current === 0;
  byId("finish").hidden = !pending;
  byId("backScore").hidden = !state.submitted && (memory || done !== count || current === count - 1);
  byId("next").disabled = !memory && !exam && !choice;
  byId("next").hidden = current === count - 1 && exam;
  byId("next").textContent = current < count - 1 ? "下一题" :
    memory ? "从头背诵" : done === count ? "查看成绩" : "继续未答题";
}

function go(index) {
  state.current = index;
  revealed = false;
  summary = false;
  save();
  render();
  byId("sentence").focus({preventScroll: true});
  window.scrollTo(0, 0);
}

function showScore() {
  summary = true;
  render();
  window.scrollTo(0, 0);
}

byId("previous").onclick = () => go(state.current - 1);
byId("next").onclick = () => {
  if (state.current < count - 1) return go(state.current + 1);
  if (mode === "memory") return go(0);
  const pending = questions.findIndex((_, i) => !state.answers[i]);
  if (pending >= 0) return go(pending);
  showScore();
};
byId("reveal").onclick = () => {
  revealed = !revealed;
  render();
  if (revealed) byId("feedback").scrollIntoView({block: "nearest"});
};
byId("finish").onclick = () => {
  const unanswered = count - state.answers.filter(Boolean).length;
  byId("submissionInfo").textContent = unanswered ?
    "还有 " + unanswered + " 题未作答。未答题计零分，交卷后不能修改。" :
    "已完成全部 " + count + " 题。交卷后不能修改答案。";
  showDialog("submission");
};
byId("cancelSubmit").onclick = () => closeDialog("submission");
byId("submit").onclick = () => {
  closeDialog("submission");
  state.submitted = true;
  questions.forEach((item, i) => {
    if (state.answers[i]) records[item.id] = state.answers[i];
  });
  write(recordsKey, records);
  save();
  showScore();
};
byId("backScore").onclick = showScore;
function restart() {
  start(newRound());
  window.scrollTo(0, 0);
}

byId("restart").onclick = restart;

function resetUnit() {
  const prefix = mode + ".";
  for (const id of Object.keys(records)) {
    if (id.startsWith(prefix)) delete records[id];
  }
  write(recordsKey, records);
  const randomKey = "english-final.random.v1";
  const random = read(randomKey);
  if (random && Array.isArray(random.ids) && Array.isArray(random.answers)) {
    random.ids.forEach((id, i) => {
      if (id.startsWith(prefix)) random.answers[i] = null;
    });
    write(randomKey, random);
  }
  restart();
}

function resetAll() {
  const keys = [recordsKey, ...units.map(unit => "english-final.unit" + unit.number + ".v1"),
    ...Object.keys(modes).map(name => "english-final." + name + ".v1")];
  try {
    keys.forEach(name => localStorage.removeItem(name));
  } catch {
    byId("warning").hidden = false;
    byId("warning").textContent = "浏览器无法清除保存的进度，请检查存储权限。";
    return;
  }
  records = {};
  showHome();
  window.scrollTo(0, 0);
}

function askReset(title, message, action) {
  byId("resetTitle").textContent = title;
  byId("resetInfo").textContent = message;
  byId("confirmReset").onclick = () => {
    closeDialog("resetDialog");
    action();
  };
  showDialog("resetDialog");
}

byId("resetAll").onclick = () => askReset("重置全部进度？",
  "将清空此浏览器中六个单元和所有模式的进度、成绩、错题和掌握记录。清空后无法恢复。", resetAll);
byId("resetRound").onclick = () => askReset("重置本轮？",
  "从本轮第一题重新开始，清除本轮作答和成绩。错题本、掌握记录及其他练习进度会保留。", restart);
byId("resetUnit").onclick = () => askReset("重置第 " + mode + " 单元？",
  "清除本单元的练习进度、错题、掌握记录和随机刷题中的作答。其他单元和模拟试卷会保留。", resetUnit);
byId("cancelReset").onclick = () => closeDialog("resetDialog");

function navigate(wrongOnly) {
  const numbers = byId("numbers");
  numbers.textContent = "";
  const pending = mode === "exam" && !state.submitted;
  const memory = mode === "memory";
  byId("legend").textContent = memory ? "选择要背诵的题目" :
    pending ? "● 已答　· 未答" : "✓ 答对　× 答错　· 未答";
  const sections = new Map();
  questions.forEach((item, i) => {
    const answer = state.answers[i];
    const right = answer === item.answer;
    if (wrongOnly && (right || !answer)) return;
    const title = modes[mode] ? "第 " + item.unit + " 单元" : "第 " + item.number + " 大题 · " + item.title;
    if (!sections.has(title)) {
      const label = document.createElement("p");
      label.textContent = title;
      const grid = document.createElement("div");
      numbers.appendChild(label);
      numbers.appendChild(grid);
      sections.set(title, grid);
    }
    const button = document.createElement("button");
    const mark = memory ? "" : !answer ? " ·" : pending ? " ●" : right ? " ✓" : " ×";
    button.textContent = (modes[mode] ? i + 1 : item.index) + mark;
    if (answer && !pending) button.className = right ? "correct" : "wrong";
    if (i === state.current) button.setAttribute("aria-current", "true");
    button.onclick = () => {
      closeDialog("navigator");
      go(i);
    };
    sections.get(title).appendChild(button);
  });
  showDialog("navigator");
}
byId("closeMap").onclick = () => closeDialog("navigator");
byId("map").onclick = () => navigate(false);
byId("review").onclick = () => navigate(true);
byId("reviewAll").onclick = () => navigate(false);
// Some embedded browsers intercept fragment links before dispatching hashchange.
document.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const target = link.getAttribute("href");
  try {
    history.pushState(null, "", target);
  } catch {
    return;
  }
  event.preventDefault();
  openMode();
});
window.addEventListener("hashchange", openMode);
openMode();
byId("loading").hidden = true;
