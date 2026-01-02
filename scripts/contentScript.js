chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "BLOCK") {
    document.documentElement.innerHTML = `
      <div class="workzone-block">
        <div>
          <h1>🚫 Blocked by WorkZone</h1>
          <p>This website is blocked for your focus session.</p>
        </div>
      </div>
    `;
  }
});
