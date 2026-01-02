chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!tab.url) return;

  chrome.storage.local.get(["blockedSites"], (res) => {
    const blockedSites = res.blockedSites || [];
    const now = Date.now();

    blockedSites.forEach(site => {
      if (now < site.blockUntil && tab.url.includes(site.site)) {
        chrome.tabs.sendMessage(tabId, { action: "BLOCK" });
      }
    });

    const active = blockedSites.filter(s => s.blockUntil > now);
    chrome.storage.local.set({ blockedSites: active });
  });
});
