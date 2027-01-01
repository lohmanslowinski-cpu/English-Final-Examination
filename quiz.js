const byId = id => document.getElementById(id);
let key, count, groups, questions, state;

function openUnit() {
  const number = Number(location.hash.slice(1));
  const unit = units.find(item => item.number === number) || units[0];
  groups = unit.groups;
  questions = groups.flatMap(group => group.items.map((item, index) => {
    const [sentence, answer, base, distractors, translation, tip] = item;
    return { number: group.number, title: group.title, index: index + 1,
      sentence, answer, base, choices: [answer, ...distractors.split("|")], translation, tip };
  }));
  count = questions.length;
  key = "english-final.unit" + unit.number + ".v1";
  state = { current: 0, answers: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && Number.isInteger(saved.current) && questions[saved.current] &&
        Array.isArray(saved.answers) && saved.answers.length <= count &&
        saved.answers.every((answer, i) => answer === null || questions[i].choices.includes(answer))) {
      state = saved;
    }
  } catch {
    byId("warning").hidden = false;
  }
  const name = "Unit " + unit.number;
  document.title = "英语期末练习 · " + name;
  byId("unitName").textContent = name;
  byId("unitTitle").textContent = unit.title;
  const nav = byId("units");
  nav.hidden = units.length < 2;
  nav.replaceChildren();
  for (const entry of units) {
    const link = document.createElement("a");
    link.href = "#" + entry.number;
    link.textContent = "第 " + entry.number + " 单元";
    if (entry === unit) link.setAttribute("aria-current", "page");
    nav.append(link);
  }
  byId("navigator").close();
  render();
  window.scrollTo(0, 0);
}

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    byId("warning").hidden = false;
  }
}

function render(summary = false) {
  const {current, answers} = state;
  const item = questions[current];
  const choice = answers[current];
  const done = answers.filter(Boolean).length;
  byId("counter").textContent = (summary ? count : current + 1) + " / " + count;
  byId("progress").max = count;
  byId("progress").value = done;
  byId("exercise").hidden = summary;
  byId("actions").hidden = summary;
  byId("summary").hidden = !summary;
  if (summary) {
    const correct = answers.filter((answer, i) => answer === questions[i].answer).length;
    byId("score").textContent = "答对 " + correct + " / " + count + " 题";
    byId("review").hidden = correct === count;
    return;
  }
  const parts = item.sentence.split("___");
  const paired = parts.length === 3;
  const label = paired ? "题 · 两空一组" : "空";
  byId("label").textContent = "第 " + item.number + " 大题 · " + item.title + " · 第 " + item.index + " " + label;
  const sentence = byId("sentence");
  sentence.replaceChildren(parts[0]);
  for (const part of parts.slice(1)) {
    const blank = document.createElement("span");
    blank.setAttribute("aria-label", "blank");
    sentence.append(blank, part);
  }
  const options = byId("options");
  options.replaceChildren();
  const position = (current * 3 + Math.floor(current / 3) + 1) % 4;
  const choices = item.choices.slice(1);
  choices.splice(position, 0, item.answer);
  choices.forEach((word, i) => {
    const button = document.createElement("button");
    const letter = document.createElement("span");
    letter.textContent = "ABCD"[i];
    button.append(letter, word);
    button.disabled = Boolean(choice);
    if (choice && word === item.answer) button.className = "correct";
    else if (word === choice) button.className = "wrong";
    button.onclick = () => {
      answers[current] = word;
      save();
      render();
      byId("next").focus({preventScroll: true});
      byId("feedback").scrollIntoView({block: "nearest"});
    };
    options.append(button);
  });
  byId("feedback").hidden = !choice;
  const right = choice === item.answer;
  byId("result").className = right ? "correct" : "wrong";
  const answerText = item.base ? item.base + " → " + item.answer : item.answer;
  byId("result").textContent = (right ? "答对了" : "答错了") + " · 正确答案 " + answerText;
  byId("translation").textContent = item.translation;
  byId("tip").textContent = item.tip;
  byId("previous").disabled = current === 0;
  byId("next").disabled = !choice;
  byId("next").textContent = current < count - 1 ? "下一题" : done === count ? "查看成绩" : "继续未答题";
}

function go(index) {
  state.current = index;
  save();
  render();
  byId("sentence").focus({preventScroll: true});
  window.scrollTo(0, 0);
}

byId("previous").onclick = () => go(state.current - 1);
byId("next").onclick = () => {
  if (state.current < count - 1) go(state.current + 1);
  else {
    const pending = questions.findIndex((_, i) => !state.answers[i]);
    if (pending >= 0) go(pending);
    else {
      render(true);
      window.scrollTo(0, 0);
    }
  }
};
byId("restart").onclick = () => {
  state.answers = [];
  go(0);
};
function navigate(wrongOnly) {
  const numbers = byId("numbers");
  numbers.replaceChildren();
  for (const group of groups) {
    const grid = document.createElement("div");
    questions.forEach((item, i) => {
      if (item.number !== group.number) return;
      const answer = state.answers[i];
      const right = answer === item.answer;
      if (wrongOnly && right) return;
      const button = document.createElement("button");
      button.textContent = item.index + (answer ? right ? " ✓" : " ×" : " ·");
      if (answer) button.className = right ? "correct" : "wrong";
      if (i === state.current) button.setAttribute("aria-current", "true");
      button.onclick = () => {
        byId("navigator").close();
        go(i);
      };
      grid.append(button);
    });
    if (grid.children.length) {
      const label = document.createElement("p");
      label.textContent = "第 " + group.number + " 大题 · " + group.title;
      numbers.append(label, grid);
    }
  }
  byId("navigator").showModal();
}
byId("map").onclick = () => navigate(false);
byId("review").onclick = () => navigate(true);
window.addEventListener("hashchange", openUnit);
openUnit();
