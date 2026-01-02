const siteInput = document.getElementById("site");
const minutesInput = document.getElementById("minutes");
const list = document.getElementById("list");

/* Add blocked site */
document.getElementById("blockBtn").addEventListener("click", () => {
  const site = siteInput.value.trim();
  const minutes = parseInt(minutesInput.value);

  if (!site || !minutes) return;

  const blockUntil = Date.now() + minutes * 60 * 1000;

  chrome.storage.local.get(["blockedSites"], (res) => {
    const blockedSites = res.blockedSites || [];
    blockedSites.push({ site, blockUntil });

    chrome.storage.local.set({ blockedSites }, () => {
      siteInput.value = "";
      minutesInput.value = "";
      loadList();
    });
  });
});

/* Load blocked sites with favicon + unblock */
function loadList() {
  chrome.storage.local.get(["blockedSites"], (res) => {
    list.innerHTML = "";

    (res.blockedSites || []).forEach((b, index) => {
      const li = document.createElement("li");

      const left = document.createElement("div");
      left.style.display = "flex";
      left.style.alignItems = "center";
      left.style.gap = "8px";

      const img = document.createElement("img");
      img.src = `https://www.google.com/s2/favicons?domain=${b.site}&sz=32`;
      img.width = 16;
      img.height = 16;

      const span = document.createElement("span");
      span.textContent = b.site;

      left.appendChild(img);
      left.appendChild(span);

      const btn = document.createElement("button");
      btn.textContent = "Unblock";
      btn.onclick = () => {
        chrome.storage.local.get(["blockedSites"], (res) => {
          const updated = res.blockedSites.filter((_, i) => i !== index);
          chrome.storage.local.set({ blockedSites: updated }, loadList);
        });
      };

      li.appendChild(left);
      li.appendChild(btn);
      list.appendChild(li);
    });
  });
}

loadList();

/* Pomodoro */
let time = 50 * 60;
let timer;

function updateTimer() {
  const m = Math.floor(time / 60);
  const s = time % 60;
  document.getElementById("timer").textContent =
    `${m}:${s.toString().padStart(2, "0")}`;
}

document.getElementById("start").onclick = () => {
  if (timer) return;
  timer = setInterval(() => {
    time--;
    updateTimer();
    if (time === 0) time = 10 * 60;
  }, 1000);
};

document.getElementById("stop").onclick = () => {
  clearInterval(timer);
  timer = null;
};
