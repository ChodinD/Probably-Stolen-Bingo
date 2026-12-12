const goalEntries = [
  ["Reputation", "get 25/30/40/50/60/75/100 Reputation with The Lower Levels/Upper Levels/Security/Black Market/Revolution", {
    factionPattern: "The Lower Levels/Upper Levels/Security/Black Market/Revolution",
    factions: ["The Lower Levels", "Upper Levels", "Security", "Black Market", "Revolution"]
  }],
  ["Own items", "own 2/3/4 different types of access card"],
  ["Own items", "own 3/4/5 access cards"],
  ["Own items", "own 1/2/3/5 #Alcohol items"],
  ["Own items", "own 3/5/7/9 Different Cassettes (not Corrupted, Damaged, or Pristine)"],
  ["Own items", "own 1/2 Different #Chemical Supply items"],
  ["Own items", "own 1/2/3 #Firearm items"],
  ["Own items", "own 1/2/3/4 #Luxury items"],
  ["Own items", "own 2/3/4/5 Machines"],
  ["Own items", "own 3/5/10 Modules"],
  ["Own items", "own 1/2/3 Special Modules (e.g. Bulk Smelting)"],
  ["Own items", "own 1/2/4 #Storage containers"],
  ["Own items", "own 2/3/5 #Substance items"],
  ["Own items", "own 1/2/3 Supply Crates"],
  ["Own items", "own 2/4/8 #Tool items"],
  ["Own items", "own 2/3/5 #Treat items"],
  ["Own items", "own 2/3/5 #Weapon items"],
  ["Sell items", "sell 1/2/3 access cards"],
  ["Sell items", "sell 1/3/5 #Alcohol items"],
  ["Sell items", "sell 3/6/9 #Ammunition items"],
  ["Sell items", "sell 4/8/16 #Basic Material items"],
  ["Sell items", "sell 3/4/6 #Beverage items"],
  ["Sell items", "sell 1/2 #Chemical Supply items"],
  ["Sell items", "sell 3/5/10 #Contraband items"],
  ["Sell items", "sell 2/3/5 energy cells"],
  ["Sell items", "sell 1/2/3 #Firearm items"],
  ["Sell items", "sell 5/10/20 #Food items"],
  ["Sell items", "sell 5/10/20 #Household Good items"],
  ["Sell items", "sell 1/2/3 #Luxury items"],
  ["Sell items", "sell 5/10/20 #Material items"],
  ["Sell items", "sell 4/8/16 #Medical items"],
  ["Sell items", "sell 1/2/5 #Melee Weapon"],
  ["Sell items", "sell 2/3/5 Modules"],
  ["Sell items", "sell 1/2/3 #Narcotic items"],
  ["Sell items", "sell 2/3/5 #Substance items"],
  ["Sell items", "sell 1/2/3 Supply Crates"],
  ["Sell items", "sell 2/4/8 #Tool items"],
  ["Sell items", "sell 2/3/5 #Treat items"],
  ["Sell items", "sell 2/4/8 #Weapon items"],
  ["Use items", "use #Material items 1/2/3 times"],
  ["Use items", "use #Chemical Supply items 1/2 times"],
  ["Use items", "use #Filter items 3/10/20 times"],
  ["Use items", "use #Household Good items 2/4/8 times (not Filters)"],
  ["Use items", "use #Luxury items 1/2/3 times (not Filters)"],
  ["Use items", "use #Medical items 1/2/3 times"],
  ["Use items", "use #Tool items 3/5/15 times"],
  ["Characters", "report Arthur Lafleur"],
  ["Characters", "report Cadet Serpico"],
  ["Characters", "sell a case to the Case enjoyer and watch him uncrate nothing"],
  ["Characters", "sell items worth 200/300/500 credits to Dr. Jackson"],
  ["Characters", "buy items worth 200/300/500 credits from Dr. Jackson"],
  ["Characters", "help Georgio so he pays you back"],
  ["Characters", "buy 1/2/3 items from James Bailey"],
  ["Characters", "report James Bailey"],
  ["Characters", "report John Smith 1/2 times"],
  ["Characters", "sell John Smith items worth 100/300/500 credits"],
  ["Characters", "buy out Juan 1/2/3 times"],
  ["Characters", "get inspected by Leroy 1/2 times"],
  ["Characters", "report Leroy"],
  ["Characters", "get Li Bei Wen to make Nomore Injectors"],
  ["Characters", "report Li Bei Wen"],
  ["Characters", "report Lou"],
  ["Characters", "sell Contraband to Odin Haraldsson"],
  ["Characters", "report Odin Haraldsson"],
  ["Characters", "sell Officer Lun a #Narcotic item"],
  ["Characters", "report wanted Officer Lun"],
  ["Characters", "use the Underground Exchange 1/2/3/4 times"],
  ["Characters", "accept a Vending Fountain or Machine from the Landlord"],
  ["Marketplace", "fulfill 1/2/3 Marketplace Requests"],
  ["Marketplace", "fulfill Georgio's Toilet Paper request"],
  ["Marketplace", "fulfill a Marketplace Request during a station event"],
  ["Security", "install an Alarm System"],
  ["Security", "keep an Alarm System powered for 1/3/7 nights"],
  ["Security", "use an Alarm Transmitter Module to gain faction Reputation for 1/3/5 nights"],
  ["Hydroponics", "harvest 7/14/21 Nutrifruit"],
  ["Hydroponics", "harvest 5/10/15 Fillerweed"],
  ["Hydroponics", "harvest a BloomBerry crop"],
  ["Hydroponics", "harvest Nutrifruit from a plant at full health"],
  ["Hydroponics", "produce Kotton Fabric with a Kotton Auto Loom module"],
  ["Hydroponics", "produce a Hydroreed Filter with a Hydroreed Filter module"],
  ["Winemaking", "ferment 1/2/3 bottles of BloomBerry Wine"],
  ["Winemaking", "make BloomBerry Wine with at least two berries"],
  ["Winemaking", "use yeast to ferment BloomBerry Wine"],
  ["Winemaking", "make a Reserve or Master Vintage BloomBerry Wine"],
  ["Winemaking", "make a Master Vintage BloomBerry Wine"],
  ["Winemaking", "sell a bottle of aged BloomBerry Wine"],
  ["Water", "remove microbes from water with a UV Lamp"],
  ["Water", "filter water before using it to grow a plant"]
];

const goalPool = goalEntries.map(([category, text, options = {}], index) => {
  const variantPattern = text.match(/\d+(?:\/\d+)+/)?.[0] ?? null;
  return {
    id: String(index),
    category,
    text,
    variantPattern,
    variants: variantPattern ? variantPattern.split("/").map(Number) : null,
    factionPattern: options.factionPattern ?? null,
    factions: options.factions ?? null
  };
});

const boardKey = "probably-stolen-bingo-board-v2";
const boardSize = 25;

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function createRandomBoard() {
  if (goalPool.length < boardSize) {
    throw new Error(`The board needs at least ${boardSize} goals; found ${goalPool.length}.`);
  }

  return shuffle(goalPool).slice(0, boardSize).map((goal) => {
    const target = goal.variants
      ? goal.variants[Math.floor(Math.random() * goal.variants.length)]
      : null;
    const faction = goal.factions
      ? goal.factions[Math.floor(Math.random() * goal.factions.length)]
      : null;
    return {
      ...goal,
      target,
      faction,
      text: getSelectedText(goal, target, faction)
    };
  });
}

function pluralizeTime(text, target) {
  return target === null ? text : text.replace(/\btimes\b/gi, target === 1 ? "time" : "times");
}

function getSelectedText(goal, target = goal.target, faction = goal.faction) {
  let text = goal.variantPattern ? goal.text.replace(goal.variantPattern, String(target)) : goal.text;
  if (goal.factionPattern) {
    text = text.replace(goal.factionPattern, faction);
  }
  return pluralizeTime(text, target);
}

function getPlainText(text) {
  return text.replace(/#([A-Za-z0-9]+)/g, "$1");
}

function getBoardText(text) {
  return text.replace(/\s*\([^)]*\)/g, "").trim();
}

function setHighlightedText(element, text) {
  element.replaceChildren();
  const pattern = /#([A-Za-z0-9]+)/g;
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    element.append(document.createTextNode(text.slice(lastIndex, match.index)));
    const tag = document.createElement("span");
    tag.className = "tag-word";
    tag.textContent = match[1];
    element.append(tag);
    lastIndex = pattern.lastIndex;
  }

  element.append(document.createTextNode(text.slice(lastIndex)));
}

function loadBoard() {
  try {
    const storedBoard = localStorage.getItem(boardKey);
    if (storedBoard) {
      const savedBoard = JSON.parse(storedBoard);
      if (Array.isArray(savedBoard) && savedBoard.length === boardSize) {
        const ids = savedBoard.map((goal) => goal.id);
        const hasUniqueKnownIds = new Set(ids).size === boardSize
          && ids.every((id) => goalPool.some((goal) => goal.id === id));
        const board = hasUniqueKnownIds && savedBoard.every((savedGoal) => {
          const goal = goalPool.find((candidate) => candidate.id === savedGoal.id);
          const validTarget = goal.variants
            ? goal.variants.includes(savedGoal.target)
            : savedGoal.target === null;
          const validFaction = goal.factions
            ? goal.factions.includes(savedGoal.faction)
            : savedGoal.faction === null;
          return validTarget && validFaction;
        });

        if (board) {
          return savedBoard.map((savedGoal) => {
            const goal = goalPool.find((candidate) => candidate.id === savedGoal.id);
            return {
              ...goal,
              target: savedGoal.target,
              faction: savedGoal.faction,
              text: getSelectedText(goal, savedGoal.target, savedGoal.faction)
            };
          });
        }
      }

      console.error("Saved bingo board is invalid; drawing a new board.");
    }
  } catch (error) {
    console.error("Could not load saved bingo board; drawing a new board.", error);
  }

  const board = createRandomBoard();
  try {
    localStorage.setItem(boardKey, JSON.stringify(board.map(({ id, target, faction }) => ({ id, target, faction }))));
  } catch (error) {
    console.error("Could not save bingo board.", error);
  }
  return board;
}

const goals = loadBoard();
const board = document.querySelector("#bingo-board");
const detailTitle = document.querySelector("#details-title");
const detailDescription = document.querySelector("#details-description");
const progressControl = document.querySelector("#progress-control");
const progressValue = document.querySelector("#progress-value");
const progressKey = "probably-stolen-bingo-static-progress-v2";
const shuffleButton = document.querySelector("#shuffle-board");
const themeToggle = document.querySelector("#theme-toggle");
const themeToggleLabel = document.querySelector("#theme-toggle-label");
const themeKey = "probably-stolen-bingo-theme";
let savedGoals = {};
let shuffleClicks = 0;

function setTheme(theme) {
  const isBluePink = theme === "blue-pink";
  document.documentElement.dataset.theme = isBluePink ? "blue-pink" : "dark";
  themeToggle.setAttribute("aria-pressed", String(isBluePink));
  themeToggle.setAttribute("aria-label", `Switch to ${isBluePink ? "dark" : "blue and pink"} theme`);
  themeToggleLabel.textContent = isBluePink ? "Dark theme" : "Blue & pink theme";
  document.querySelector('meta[name="theme-color"]').content = isBluePink ? "#10141c" : "#111713";
}

let savedTheme = "dark";
try {
  const storedTheme = localStorage.getItem(themeKey);
  if (storedTheme === "dark" || storedTheme === "blue-pink") {
    savedTheme = storedTheme;
  }
} catch (error) {
  console.error("Could not load saved theme preference.", error);
}
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "blue-pink" ? "dark" : "blue-pink";
  setTheme(nextTheme);
  try {
    localStorage.setItem(themeKey, nextTheme);
  } catch (error) {
    console.error("Could not save theme preference.", error);
  }
});

try {
  const storedProgress = localStorage.getItem(progressKey);
  if (storedProgress) {
    const parsedProgress = JSON.parse(storedProgress);
    if (parsedProgress && typeof parsedProgress === "object" && !Array.isArray(parsedProgress)) {
      savedGoals = parsedProgress;
    } else {
      throw new TypeError("Saved goal progress must be an object.");
    }
  }
} catch (error) {
  console.error("Could not load saved goal progress.", error);
}

function getGoalState(goal) {
  const state = savedGoals[goal.id];
  return state && typeof state === "object" && !Array.isArray(state) ? state : {};
}

function getProgressVariantKey(goal) {
  return goal.faction ? `${goal.target}:${goal.faction}` : String(goal.target);
}

function getProgress(goal) {
  const state = getGoalState(goal);
  const progress = state.progress;
  if (goal.variants) {
    const count = progress?.[getProgressVariantKey(goal)];
    if (goal.target === 1 && state.checked === true && count === undefined) {
      return 1;
    }
    return Number.isInteger(count) && count >= 0 && count <= goal.target ? count : 0;
  }

  return typeof progress === "boolean" ? progress : false;
}

function updateGoalProgress(goal, button) {
  const progress = getProgress(goal);
  const isCountGoal = Boolean(goal.variants);
  const percent = isCountGoal ? (progress / goal.target) * 100 : Number(progress) * 100;
  const isComplete = isCountGoal ? progress === goal.target : Boolean(progress);
  const isPartial = progress > 0 && !isComplete;

  button.classList.toggle("is-partial", isPartial);
  button.classList.toggle("is-complete", isComplete);
  button.querySelector(".goal-meter-fill").style.width = `${percent}%`;
  const displayText = getPlainText(getBoardText(goal.text));
  button.setAttribute(
    "aria-label",
    `${displayText}, ${isCountGoal ? `${progress} of ${goal.target}` : isComplete ? "complete" : "not complete"}`
  );
}

function saveGoalState(goal, state) {
  savedGoals[goal.id] = state;
  try {
    localStorage.setItem(progressKey, JSON.stringify(savedGoals));
  } catch (error) {
    console.error("Could not save goal progress.", error);
  }
}

function addDoneSwitch(goal, button, isDone) {
  const label = document.createElement("label");
  const toggle = document.createElement("input");
  const track = document.createElement("span");
  const knob = document.createElement("span");
  const status = document.createElement("span");

  label.className = "toggle-control";
  toggle.type = "checkbox";
  toggle.className = "goal-toggle";
  toggle.role = "switch";
  toggle.checked = isDone;
  toggle.setAttribute("aria-label", `Mark "${getPlainText(goal.text)}" as complete`);
  track.className = "switch-track";
  track.setAttribute("aria-hidden", "true");
  knob.className = "switch-knob";
  track.append(knob);
  status.className = "switch-status";
  status.textContent = isDone ? "Done" : "Not done";
  toggle.addEventListener("change", () => {
    const updatedState = getGoalState(goal);
    if (goal.variants) {
      updatedState.progress = {
        ...(updatedState.progress && typeof updatedState.progress === "object" ? updatedState.progress : {}),
        [getProgressVariantKey(goal)]: toggle.checked ? goal.target : 0
      };
      delete updatedState.checked;
    } else {
      updatedState.progress = toggle.checked;
    }

    status.textContent = toggle.checked ? "Done" : "Not done";
    progressValue.value = status.textContent;
    saveGoalState(goal, updatedState);
    updateGoalProgress(goal, button);
  });

  label.append(toggle, track, status);
  progressControl.append(label);
  progressValue.value = isDone ? "Done" : "Not done";
}

function renderGoalProgress(goal, button) {
  const progress = getProgress(goal);
  progressControl.replaceChildren();

  if (goal.variants) {
    if (goal.target === 1) {
      addDoneSwitch(goal, button, progress === 1 || getGoalState(goal).checked === true);
      return;
    }

    const progressLabel = document.createElement("label");
    const slider = document.createElement("input");
    const sliderRow = document.createElement("div");
    const maxButton = document.createElement("button");

    progressLabel.className = "count-label";
    progressLabel.htmlFor = `progress-${goal.id}`;
    progressLabel.textContent = "Progress";
    slider.id = `progress-${goal.id}`;
    slider.type = "range";
    slider.min = "0";
    slider.max = String(goal.target);
    slider.step = "1";
    slider.value = String(progress);
    slider.setAttribute("aria-label", `Progress toward ${getPlainText(goal.text)}`);
    const updateProgress = () => {
      const current = Number(slider.value);
      const updatedState = getGoalState(goal);
      updatedState.progress = {
        ...(updatedState.progress && typeof updatedState.progress === "object" ? updatedState.progress : {}),
        [getProgressVariantKey(goal)]: current
      };
      progressValue.value = `${current} / ${goal.target}`;
      saveGoalState(goal, updatedState);
      updateGoalProgress(goal, button);
    };
    slider.addEventListener("input", () => {
      updateProgress();
    });

    sliderRow.className = "slider-row";
    maxButton.className = "max-progress-button";
    maxButton.type = "button";
    maxButton.textContent = "✓";
    maxButton.setAttribute("aria-label", `Complete "${getPlainText(goal.text)}"`);
    maxButton.title = "Set progress to the target";
    maxButton.addEventListener("click", () => {
      slider.value = String(goal.target);
      updateProgress();
    });
    sliderRow.append(slider, maxButton);
    progressControl.append(progressLabel, sliderRow);
    progressValue.value = `${progress} / ${goal.target}`;
    return;
  }

  addDoneSwitch(goal, button, progress);
}

function showGoal(goal, button) {
  document.querySelectorAll(".goal-cell").forEach((cell) => {
    cell.setAttribute("aria-pressed", String(cell === button));
  });

  setHighlightedText(detailTitle, goal.text);
  detailDescription.textContent = `${goal.category} goal. Track your progress toward this target.`;
  renderGoalProgress(goal, button);
}

function clearSelection() {
  document.querySelectorAll(".goal-cell[aria-pressed='true']").forEach((cell) => {
    cell.setAttribute("aria-pressed", "false");
  });
  detailTitle.textContent = "Choose a square";
  detailDescription.textContent = "Select any goal on your board and its details will show up here.";
  progressControl.replaceChildren();
  progressValue.value = "Not done";
}

function renderBoard() {
  board.replaceChildren();
  goals.forEach((goal, index) => {
    if (index % 5 === 0) {
      board.append(document.createElement("tr"));
    }

    const row = board.lastElementChild;
    const cell = document.createElement("td");
    const button = document.createElement("button");
    const title = document.createElement("span");
    const meter = document.createElement("span");
    const meterFill = document.createElement("span");

    button.className = "goal-cell";
    button.type = "button";
    title.className = "goal-title";
    setHighlightedText(title, getBoardText(goal.text));
    meter.className = "goal-meter";
    meter.setAttribute("aria-hidden", "true");
    meterFill.className = "goal-meter-fill";
    meter.append(meterFill);
    button.append(title, meter);
    button.setAttribute("aria-pressed", "false");
    updateGoalProgress(goal, button);
    button.addEventListener("click", () => showGoal(goal, button));
    cell.append(button);
    row.append(cell);
  });
}

function saveBoard(nextGoals) {
  try {
    localStorage.setItem(boardKey, JSON.stringify(nextGoals.map(({ id, target, faction }) => ({ id, target, faction }))));
  } catch (error) {
    console.error("Could not save bingo board.", error);
  }
}

renderBoard();

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  if (event.target.closest(".goal-cell") || event.target.closest("#progress-control")) {
    return;
  }

  clearSelection();
});

shuffleButton.addEventListener("click", () => {
  shuffleClicks += 1;
  if (shuffleClicks < 3) {
    shuffleButton.textContent = `Shuffle board (${shuffleClicks}/3)`;
    return;
  }

  shuffleClicks = 0;
  shuffleButton.textContent = "Shuffle board";
  savedGoals = {};
  try {
    localStorage.removeItem(progressKey);
  } catch (error) {
    console.error("Could not clear saved goal progress.", error);
  }

  goals.splice(0, goals.length, ...createRandomBoard());
  saveBoard(goals);
  renderBoard();
  clearSelection();
});
