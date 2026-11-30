// 台灣校園常見愛校服務任務預設清單（分「教室內任務」與「校園公共區」）
const DEFAULT_TASKS = [
  { id: "blackboard", name: "擦黑板與清板溝", icon: "🧽", detail: "將黑板擦拭乾淨、清理板溝粉筆灰並整理板擦機", color: "#FFE066", active: true, category: "classroom" },
  { id: "recycling", name: "資源回收分類整理", icon: "♻️", detail: "將紙類、塑膠、鐵鋁罐壓扁分類整齊並送至回收站", color: "#CAFFBF", active: true, category: "classroom" },
  { id: "windows", name: "擦拭教室窗戶玻璃", icon: "🪟", detail: "使用刮刀與抹布擦拭教室內外窗戶與窗框灰塵", color: "#A0C4FF", active: true, category: "classroom" },
  { id: "bookshelf", name: "班級圖書角整理", icon: "📚", detail: "將班級圖書依編號排整齊，並擦拭書櫃層板", color: "#FFD6A5", active: true, category: "classroom" },
  { id: "plants", name: "班級與走廊植物澆水", icon: "🌱", detail: "幫盆栽澆水、撿拾枯葉並清理花盆底盤積水", color: "#B8F2E6", active: true, category: "classroom" },
  { id: "desks", name: "講桌與門把消毒擦拭", icon: "✨", detail: "用酒精或抹布將講桌、門把、電燈開關擦拭乾淨", color: "#FFADAD", active: true, category: "classroom" },
  { id: "water_dispenser", name: "飲水機台周邊清潔", icon: "💧", detail: "擦拭飲水機外部水漬並清理接水盤", color: "#C8E7FF", active: true, category: "classroom" },
  { id: "sweeping", name: "教室地板掃地與拖地", icon: "🧹", detail: "仔細清掃座位底下死角並用拖把拖過一遍", color: "#FDFFB6", active: true, category: "classroom" },
  { id: "leaves", name: "校園落葉清掃小隊", icon: "🍂", detail: "帶著大掃把與畚斗清掃操場旁或中庭步道落葉", color: "#F9DCC4", active: true, category: "campus" },
  { id: "library", name: "圖書館圖書上架志工", icon: "📖", detail: "協助圖書館老師將歸還書籍分類上架與擦書背", color: "#FFC6FF", active: true, category: "campus" },
  { id: "pe_room", name: "體育器材室球具歸位", icon: "🏀", detail: "將籃球、排球、羽球拍與三角錐清點並排列整齊", color: "#FFD1B3", active: true, category: "campus" },
  { id: "health_center", name: "健康中心愛心小志工", icon: "🩹", detail: "協助護理師整理衛教宣導單與擦拭觀察床鋪周邊", color: "#FDE2E4", active: true, category: "campus" },
  { id: "office_helper", name: "處室辦公室文書幫手", icon: "📎", detail: "協助老師發放班級通知單、蓋章或整理講義資料", color: "#E2ECE9", active: true, category: "campus" },
  { id: "special_room", name: "專科教室桌椅歸位", icon: "🪑", detail: "將自然/音樂/電腦教室的椅子靠攏並撿拾地面垃圾", color: "#CDEAC0", active: true, category: "campus" },
  { id: "garden", name: "校園花圃拔草與撿垃圾", icon: "🌻", detail: "拔除花圃雜草並撿拾樹叢中的塑膠袋或紙屑", color: "#D8F3DC", active: true, category: "campus" },
  { id: "bulletin", name: "走廊公佈欄與獎盃擦拭", icon: "🏆", detail: "輕輕擦拭走廊展示櫃玻璃與公佈欄邊框灰塵", color: "#F1E3D3", active: true, category: "campus" }
];

const PASTEL_PALETTE = [
  "#FFE066", "#FFADAD", "#CAFFBF", "#A0C4FF",
  "#FFD6A5", "#FFC6FF", "#B8F2E6", "#FDFFB6",
  "#FDE2E4", "#CDEAC0", "#C8E7FF", "#FFD1B3"
];

const CUTE_ICONS = ["🧹", "🧽", "🌱", "📚", "♻️", "🪟", "✨", "🏀", "🍂", "🌻", "📎", "🏆"];

const TIME_OPTIONS = [
  "🕒 下課時間 10 分鐘",
  "🕒 午休時段 15 分鐘",
  "🕒 午休時段 20 分鐘",
  "🕒 早自習 15 分鐘",
  "🕒 放學後 15 分鐘",
  "🕒 打掃時間加碼服務"
];

const REWARD_OPTIONS = [
  "⭐ 愛校服務認證 1 次",
  "⭐ 銷警告 / 違規紀錄 1 次",
  "⭐ 班級榮譽點數 +2 點",
  "⭐ 衛生股長認證優良章",
  "⭐ 服務學習時數認證"
];

// 狀態管理
let tasks = [];
let historyRecords = [];
let isSpinning = false;
let currentAngle = 0;
let soundEnabled = true;
let audioCtx = null;
let currentWinner = null;
let currentBonus = { time: TIME_OPTIONS[1], reward: REWARD_OPTIONS[0] };

// DOM 元素
const canvas = document.getElementById("wheelCanvas");
const ctx = canvas.getContext("2d");
const wheelPointer = document.getElementById("wheelPointer");
const spinBtn = document.getElementById("spinBtn");
const bigSpinBtn = document.getElementById("bigSpinBtn");
const soundToggleBtn = document.getElementById("soundToggleBtn");
const statusBubble = document.getElementById("statusBubble");
const activeCountEl = document.getElementById("activeCount");
const taskListEl = document.getElementById("taskList");
const addTaskForm = document.getElementById("addTaskForm");
const taskInput = document.getElementById("taskInput");
const detailInput = document.getElementById("detailInput");
const historyListEl = document.getElementById("historyList");

const selectAllBtn = document.getElementById("selectAllBtn");
const selectClassroomBtn = document.getElementById("selectClassroomBtn");
const selectCampusBtn = document.getElementById("selectCampusBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const resetDefaultBtn = document.getElementById("resetDefaultBtn");
const shareWheelBtn = document.getElementById("shareWheelBtn");

// 彈窗元素
const resultModal = document.getElementById("resultModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const winnerNameEl = document.getElementById("winnerName");
const winnerRecommendEl = document.getElementById("winnerRecommend");
const bonusResultEl = document.getElementById("bonusResult");
const rerollBonusBtn = document.getElementById("rerollBonusBtn");
const copyRecordBtn = document.getElementById("copyRecordBtn");
const spinAgainBtn = document.getElementById("spinAgainBtn");
const toastEl = document.getElementById("toast");

// ===============================
// 🎵 可愛校園風音效合成器 (Web Audio API)
// ===============================
function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// 1. 轉盤經過格子的「啵啵！清脆木琴叮咚聲」
function playCuteBloop() {
  if (!soundEnabled) return;
  const actx = getAudioContext();
  if (!actx) return;

  const now = actx.currentTime;
  const osc = actx.createOscillator();
  const gain = actx.createGain();

  const cuteNotes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  const baseFreq = cuteNotes[Math.floor(Math.random() * cuteNotes.length)];

  osc.type = "sine";
  osc.frequency.setValueAtTime(baseFreq * 0.8, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.3, now + 0.055);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

  osc.connect(gain);
  gain.connect(actx.destination);

  osc.start(now);
  osc.stop(now + 0.08);
}

// 2. 點擊按鈕或小動物時的「Q彈果凍啵！聲」
function playCutePop() {
  if (!soundEnabled) return;
  const actx = getAudioContext();
  if (!actx) return;

  const now = actx.currentTime;
  const osc = actx.createOscillator();
  const gain = actx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(400, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);

  gain.gain.setValueAtTime(0.22, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  osc.connect(gain);
  gain.connect(actx.destination);

  osc.start(now);
  osc.stop(now + 0.11);
}

// 3. 抽中任務時的「校園鐘聲＋歡樂卡通八音盒過關旋律✨」
function playCuteFanfare() {
  if (!soundEnabled) return;
  const actx = getAudioContext();
  if (!actx) return;

  const now = actx.currentTime;
  const melody = [
    { freq: 659.25, time: 0.0, dur: 0.12 },   // E5
    { freq: 523.25, time: 0.12, dur: 0.12 },  // C5
    { freq: 587.33, time: 0.24, dur: 0.12 },  // D5
    { freq: 392.00, time: 0.36, dur: 0.18 },  // G4
    { freq: 587.33, time: 0.56, dur: 0.12 },  // D5
    { freq: 659.25, time: 0.68, dur: 0.12 },  // E5
    { freq: 1046.5, time: 0.80, dur: 0.42 }   // C6
  ];

  melody.forEach((n) => {
    const osc = actx.createOscillator();
    const subOsc = actx.createOscillator();
    const gain = actx.createGain();

    osc.type = "triangle";
    subOsc.type = "sine";
    osc.frequency.setValueAtTime(n.freq, now + n.time);
    subOsc.frequency.setValueAtTime(n.freq * 2, now + n.time);

    gain.gain.setValueAtTime(0.001, now + n.time);
    gain.gain.linearRampToValueAtTime(0.24, now + n.time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + n.time + n.dur);

    osc.connect(gain);
    subOsc.connect(gain);
    gain.connect(actx.destination);

    osc.start(now + n.time);
    subOsc.start(now + n.time);
    osc.stop(now + n.time + n.dur + 0.02);
    subOsc.stop(now + n.time + n.dur + 0.02);
  });
}

// 4. 抽出任務時的「恭喜妳！」可愛語音播報 (Web Speech API)
function speakCongrats(taskName) {
  if (!soundEnabled) return;
  if (!("speechSynthesis" in window)) return;

  try {
    window.speechSynthesis.cancel();
    const text = taskName ? `恭喜妳！抽中${taskName}！` : "恭喜妳！";
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-TW";
    // 調高音調與稍微加快語速，呈現活潑可愛的卡通女聲感
    utter.pitch = 1.45;
    utter.rate = 1.08;
    utter.volume = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const twVoice =
      voices.find((v) => v.lang === "zh-TW" && /female|hsiao|yating|hanhan|google|mei-jia/i.test(v.name)) ||
      voices.find((v) => v.lang === "zh-TW" || v.lang === "zh_TW") ||
      voices.find((v) => v.lang.startsWith("zh"));
    if (twVoice) {
      utter.voice = twVoice;
    }

    window.speechSynthesis.speak(utter);
  } catch (e) {
    console.warn("語音播報失敗", e);
  }
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

// ===============================
// 📦 初始化與網址分享參數載入
// ===============================
function initApp() {
  const urlParams = new URLSearchParams(window.location.search);
  const sharedTasks = urlParams.get("tasks");

  if (sharedTasks) {
    try {
      const names = sharedTasks.split(",").map((s) => s.trim()).filter(Boolean);
      if (names.length >= 2) {
        tasks = names.map((name, idx) => {
          const found = DEFAULT_TASKS.find((b) => b.name === name);
          return found
            ? { ...found, active: true }
            : {
                id: "custom_" + idx + "_" + Date.now(),
                name,
                icon: CUTE_ICONS[idx % CUTE_ICONS.length],
                detail: "認真完成老師交辦的愛校服務任務！",
                color: PASTEL_PALETTE[idx % PASTEL_PALETTE.length],
                active: true,
                category: "classroom"
              };
        });
        showToast("✨ 已載入分享的愛校服務任務清單！");
      }
    } catch (e) {
      console.warn("解析分享參數失敗", e);
    }
  }

  if (tasks.length === 0) {
    const saved = localStorage.getItem("tw_school_service_tasks_v1");
    if (saved) {
      try {
        tasks = JSON.parse(saved);
      } catch (e) {
        tasks = structuredClone(DEFAULT_TASKS);
      }
    } else {
      tasks = structuredClone(DEFAULT_TASKS);
    }
  }

  renderTaskList();
  drawWheel();
}

function saveTasks() {
  localStorage.setItem("tw_school_service_tasks_v1", JSON.stringify(tasks));
}

function getActiveTasks() {
  return tasks.filter((t) => t.active);
}

// ===============================
// 🎨 繪製可愛校園風轉盤
// ===============================
function drawWheel() {
  const active = getActiveTasks();
  const width = canvas.width;
  const height = canvas.height;
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(cx, cy) - 18;

  ctx.clearRect(0, 0, width, height);

  if (active.length === 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#E8F4FF";
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = "#3D405B";
    ctx.stroke();

    ctx.fillStyle = "#3D405B";
    ctx.font = "900 28px 'M PLUS Rounded 1c', 'Noto Sans TC', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("請在右邊勾選至少 2 項愛校服務任務喔 🏫", cx, cy);
    ctx.restore();
    return;
  }

  const sliceAngle = (Math.PI * 2) / active.length;

  active.forEach((item, index) => {
    const startAngle = currentAngle + index * sliceAngle;
    const endAngle = startAngle + sliceAngle;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = item.color || PASTEL_PALETTE[index % PASTEL_PALETTE.length];
    ctx.fill();

    ctx.lineWidth = 5;
    ctx.strokeStyle = "#3D405B";
    ctx.stroke();
    ctx.restore();

    // 扇形邊緣圓點裝飾
    const midAngle = startAngle + sliceAngle / 2;
    const dotX = cx + Math.cos(midAngle) * (radius - 18);
    const dotY = cy + Math.sin(midAngle) * (radius - 18);
    ctx.save();
    ctx.beginPath();
    ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#3D405B";
    ctx.stroke();
    ctx.restore();

    // 繪製任務名稱與圖示
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(midAngle);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";

    const fontSize = active.length > 14 ? 19 : active.length > 10 ? 21 : 24;
    ctx.font = `900 ${fontSize}px 'M PLUS Rounded 1c', 'Noto Sans TC', sans-serif`;

    const displayLabel = `${item.icon || "🧹"} ${item.name}`;
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineJoin = "round";
    ctx.strokeText(displayLabel, radius - 34, 0);

    ctx.fillStyle = "#3D405B";
    ctx.fillText(displayLabel, radius - 34, 0);
    ctx.restore();
  });

  // 外圈可愛粗框
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.lineWidth = 12;
  ctx.strokeStyle = "#3D405B";
  ctx.stroke();
  ctx.restore();
}

// ===============================
// 🎡 轉動轉盤動畫與指針碰撞偵測
// ===============================
function spinWheel() {
  if (isSpinning) return;
  const active = getActiveTasks();
  if (active.length < 2) {
    showToast("🏫 請至少勾選 2 項愛校服務任務才能抽籤喔！");
    return;
  }

  playCutePop();
  isSpinning = true;
  spinBtn.disabled = true;
  bigSpinBtn.disabled = true;

  const cheerSquad = document.getElementById("cheerSquad");
  if (cheerSquad) cheerSquad.classList.add("excited");

  const cheeringLines = [
    "🐶 柴柴風紀股長：「汪汪！轉盤轉動中～今天會抽到哪一項服務任務呢？」",
    "🐰 兔兔衛生股長：「不管是掃地還是擦窗戶，把校園變乾淨最棒了！」",
    "🐱 喵喵圖書志工：「喵嗚～如果抽到圖書角整理，記得找我一起排書喔！」",
    "🐥 小雞環保尖兵：「啾啾！做好資源回收跟澆水，地球跟花朵都會感謝你～」",
    "🐻 熊熊園藝隊長：「吼吼～會不會抽中去花圃幫小花拔草呢？」"
  ];
  statusBubble.textContent = cheeringLines[Math.floor(Math.random() * cheeringLines.length)];

  const sliceAngle = (Math.PI * 2) / active.length;
  const extraSpins = (6 + Math.random() * 3) * Math.PI * 2;
  const randomOffset = Math.random() * Math.PI * 2;
  const startAngle = currentAngle;
  const targetAngle = startAngle + extraSpins + randomOffset;
  const duration = 4300;
  const startTime = performance.now();

  let lastTickIndex = -1;

  function animate(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 4);
    currentAngle = startAngle + (targetAngle - startAngle) * easeOut;

    drawWheel();

    const pointerAngle = (1.5 * Math.PI - (currentAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const currentIndex = Math.floor(pointerAngle / sliceAngle) % active.length;

    if (currentIndex !== lastTickIndex && progress < 0.992) {
      lastTickIndex = currentIndex;
      playCuteBloop();
      triggerPointerBounce();
    }

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      isSpinning = false;
      spinBtn.disabled = false;
      bigSpinBtn.disabled = false;

      const finalPointerAngle = (1.5 * Math.PI - (currentAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const winningIndex = Math.floor(finalPointerAngle / sliceAngle) % active.length;
      const winner = active[winningIndex];
      onSpinComplete(winner);
    }
  }

  requestAnimationFrame(animate);
}

function triggerPointerBounce() {
  wheelPointer.classList.add("tick");
  clearTimeout(wheelPointer._timer);
  wheelPointer._timer = setTimeout(() => {
    wheelPointer.classList.remove("tick");
  }, 65);
}

function onSpinComplete(winner) {
  currentWinner = winner;
  const cheerSquad = document.getElementById("cheerSquad");
  if (cheerSquad) cheerSquad.classList.remove("excited");

  playCuteFanfare();
  setTimeout(() => {
    speakCongrats(winner.name);
  }, 350);
  launchConfetti();

  statusBubble.textContent = `🎉 恭喜妳！請負責【${winner.icon || "🧹"} ${winner.name}】！加油加油～`;

  winnerNameEl.textContent = `${winner.icon || "🧹"} ${winner.name}`;
  winnerRecommendEl.textContent = `✨ 執行重點：${winner.detail || "認真完成環境清潔並請師長檢查簽名"}`;
  rollBonus(false);

  addHistoryRecord(winner);
  resultModal.classList.remove("hidden");
}

function rollBonus(playSound = true) {
  if (playSound) playCutePop();
  const time = TIME_OPTIONS[Math.floor(Math.random() * TIME_OPTIONS.length)];
  const reward = REWARD_OPTIONS[Math.floor(Math.random() * REWARD_OPTIONS.length)];
  currentBonus = { time, reward };
  bonusResultEl.innerHTML = `
    <span class="badge time-badge">${time}</span>
    <span class="badge reward-badge">${reward}</span>
  `;
}

// ===============================
// 📋 任務貼紙清單渲染與操作
// ===============================
function renderTaskList() {
  const activeCount = getActiveTasks().length;
  activeCountEl.textContent = activeCount;

  taskListEl.innerHTML = "";
  tasks.forEach((item) => {
    const chip = document.createElement("div");
    chip.className = `brand-chip ${item.active ? "active" : "inactive"}`;
    chip.style.setProperty("--chip-bg", item.color + "55");

    chip.innerHTML = `
      <div class="brand-info">
        <span class="brand-icon">${item.icon || "🧹"}</span>
        <div class="brand-text">
          <span class="brand-title">${escapeHtml(item.name)}</span>
          <span class="brand-sub">${escapeHtml(item.detail || "愛校服務項目")}</span>
        </div>
      </div>
      <button class="delete-brand-btn" title="刪除此任務" aria-label="刪除 ${escapeHtml(item.name)}">✕</button>
    `;

    chip.addEventListener("click", (e) => {
      if (e.target.closest(".delete-brand-btn")) return;
      if (isSpinning) return;
      playCutePop();
      item.active = !item.active;
      saveTasks();
      renderTaskList();
      drawWheel();
    });

    const delBtn = chip.querySelector(".delete-brand-btn");
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (isSpinning) return;
      playCutePop();
      tasks = tasks.filter((t) => t.id !== item.id);
      saveTasks();
      renderTaskList();
      drawWheel();
    });

    taskListEl.appendChild(chip);
  });
}

// 新增自訂任務
addTaskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (isSpinning) return;

  const name = taskInput.value.trim();
  const detail = detailInput.value.trim() || "認真完成後請找老師或股長檢查蓋章";

  if (!name) {
    showToast("🏫 請先輸入愛校服務任務名稱喔！");
    return;
  }

  if (tasks.some((t) => t.name.toLowerCase() === name.toLowerCase())) {
    showToast("📋 這項服務任務已經在貼紙簿裡囉！");
    return;
  }

  playCutePop();
  const newTask = {
    id: "task_" + Date.now(),
    name,
    icon: CUTE_ICONS[tasks.length % CUTE_ICONS.length],
    detail,
    color: PASTEL_PALETTE[tasks.length % PASTEL_PALETTE.length],
    active: true,
    category: "classroom"
  };

  tasks.unshift(newTask);
  taskInput.value = "";
  detailInput.value = "";
  saveTasks();
  renderTaskList();
  drawWheel();
  showToast(`✨ 已新增「${name}」任務貼紙！`);
});

// 快速分類篩選按鈕
selectAllBtn.addEventListener("click", () => {
  if (isSpinning) return;
  playCutePop();
  tasks.forEach((t) => (t.active = true));
  saveTasks();
  renderTaskList();
  drawWheel();
  showToast("📋 已勾選全部愛校服務任務！");
});

selectClassroomBtn.addEventListener("click", () => {
  if (isSpinning) return;
  playCutePop();
  tasks.forEach((t) => {
    t.active = t.category === "classroom";
  });
  saveTasks();
  renderTaskList();
  drawWheel();
  showToast("🏠 已切換為「教室內」愛校服務任務！");
});

selectCampusBtn.addEventListener("click", () => {
  if (isSpinning) return;
  playCutePop();
  tasks.forEach((t) => {
    t.active = t.category === "campus";
  });
  saveTasks();
  renderTaskList();
  drawWheel();
  showToast("🌳 已切換為「校園公共區域 & 處室」愛校服務任務！");
});

shuffleBtn.addEventListener("click", () => {
  if (isSpinning) return;
  playCutePop();
  for (let i = tasks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tasks[i], tasks[j]] = [tasks[j], tasks[i]];
  }
  saveTasks();
  renderTaskList();
  drawWheel();
  showToast("🔀 已重新洗牌轉盤任務順序！");
});

resetDefaultBtn.addEventListener("click", () => {
  if (isSpinning) return;
  playCutePop();
  tasks = structuredClone(DEFAULT_TASKS);
  saveTasks();
  renderTaskList();
  drawWheel();
  showToast("🔄 已還原預設的 16 項校園愛校服務任務！");
});

// ===============================
// 🏅 紀錄與公開分享功能
// ===============================
function addHistoryRecord(winner) {
  const now = new Date();
  const timeStr = now.toTimeString().slice(0, 5);
  historyRecords.unshift({
    name: winner.name,
    icon: winner.icon || "🧹",
    time: timeStr
  });
  if (historyRecords.length > 10) historyRecords.pop();

  historyListEl.innerHTML = historyRecords
    .map(
      (r) => `
      <div class="history-item">
        <span>${r.icon} ${escapeHtml(r.name)}</span>
        <span class="history-time">${r.time}</span>
      </div>
    `
    )
    .join("");
}

shareWheelBtn.addEventListener("click", async () => {
  playCutePop();
  const activeNames = getActiveTasks().map((t) => t.name).join(",");
  const url = new URL(window.location.href);
  url.searchParams.set("tasks", activeNames);
  const shareUrl = url.toString();

  try {
    await navigator.clipboard.writeText(shareUrl);
    showToast("🔗 已複製公開分享連結！傳給老師或同學就能一起抽籤！");
  } catch (e) {
    prompt("請複製以下公開轉盤連結：", shareUrl);
  }
});

copyRecordBtn.addEventListener("click", async () => {
  if (!currentWinner) return;
  playCutePop();
  const today = new Date().toLocaleDateString("zh-TW");
  const msg = `🏫【愛校服務小志工任務通知單】\n📅 日期：${today}\n🎯 抽中服務項目：${currentWinner.icon || "🧹"} ${currentWinner.name}\n✨ 執行重點：${currentWinner.detail}\n⏱️ 建議執行時段：${currentBonus.time}\n🏅 完成獎勵認證：${currentBonus.reward}\n（完成後請找負責老師或股長檢查簽章喔！辛苦了～）`;

  try {
    await navigator.clipboard.writeText(msg);
    showToast("📋 已複製愛校服務簽到單文字！可貼到班級群組或紀錄表！");
  } catch (e) {
    showToast("複製失敗，請手動選取複製");
  }
});

// ===============================
// 🎛️ 事件綁定與彩帶特效
// ===============================
spinBtn.addEventListener("click", spinWheel);
bigSpinBtn.addEventListener("click", spinWheel);

soundToggleBtn.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  if (soundEnabled) playCutePop();
  soundToggleBtn.textContent = soundEnabled ? "🔊 可愛音效：開" : "🔇 可愛音效：關";
});

closeModalBtn.addEventListener("click", () => {
  playCutePop();
  resultModal.classList.add("hidden");
});

resultModal.addEventListener("click", (e) => {
  if (e.target === resultModal) {
    resultModal.classList.add("hidden");
  }
});

rerollBonusBtn.addEventListener("click", () => rollBonus(true));

const replayVoiceBtn = document.getElementById("replayVoiceBtn");
if (replayVoiceBtn) {
  replayVoiceBtn.addEventListener("click", () => {
    playCutePop();
    speakCongrats(currentWinner ? currentWinner.name : "");
  });
}

spinAgainBtn.addEventListener("click", () => {
  resultModal.classList.add("hidden");
  spinWheel();
});

function showToast(text) {
  toastEl.textContent = text;
  toastEl.classList.remove("hidden");
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2800);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

function launchConfetti() {
  const cCanvas = document.getElementById("confettiCanvas");
  const cCtx = cCanvas.getContext("2d");
  cCanvas.width = window.innerWidth;
  cCanvas.height = window.innerHeight;

  const pieces = Array.from({ length: 85 }, () => ({
    x: cCanvas.width / 2 + (Math.random() - 0.5) * 180,
    y: cCanvas.height / 2,
    vx: (Math.random() - 0.5) * 15,
    vy: -Math.random() * 15 - 5,
    size: 8 + Math.random() * 7,
    color: ["#4EA8DE", "#FFD166", "#FF6B8B", "#80ED99", "#CDB4DB", "#FF9F1C"][Math.floor(Math.random() * 6)],
    rot: Math.random() * Math.PI,
    vRot: (Math.random() - 0.5) * 0.2,
    isCircle: Math.random() > 0.5
  }));

  let frame = 0;
  function tick() {
    frame++;
    cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.36;
      p.rot += p.vRot;

      cCtx.save();
      cCtx.translate(p.x, p.y);
      cCtx.rotate(p.rot);
      cCtx.fillStyle = p.color;
      if (p.isCircle) {
        cCtx.beginPath();
        cCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        cCtx.fill();
      } else {
        cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      }
      cCtx.restore();
    });

    if (frame < 105) {
      requestAnimationFrame(tick);
    } else {
      cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
    }
  }
  requestAnimationFrame(tick);
}

initApp();

// ===============================
// 🐾 點擊卡通動物股長互動音效與可愛台詞
// ===============================
const CHAR_QUOTES = [
  "🐶 柴柴風紀股長：「汪汪！做完愛校服務記得找老師或我蓋認證章喔！」",
  "🐰 兔兔衛生股長：「把黑板跟窗戶擦得亮晶晶，心情也會跟著超好喔✨」",
  "🐱 喵喵圖書志工：「喵嗚～圖書角的書如果排得整整齊齊，大家看書更方便！」",
  "🐥 小雞環保尖兵：「啾啾！喝完的寶特瓶跟鋁箔包記得先沖洗壓扁再回收喔♻️」",
  "🐻 熊熊園藝隊長：「走廊跟花圃的小花小草喝飽水，校園就會充滿活力🌱」"
];

document.querySelectorAll(".char-header-card, .cheer-char, .peeking-bear").forEach((el, idx) => {
  el.addEventListener("click", () => {
    playCutePop();
    const quote = CHAR_QUOTES[idx % CHAR_QUOTES.length];
    statusBubble.textContent = quote;
    showToast(quote);
  });
});
