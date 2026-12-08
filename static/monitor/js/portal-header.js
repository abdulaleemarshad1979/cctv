// Header stats: read-only view of the dashboard's own `cameras`.
(function () {
  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el && el.textContent !== String(value)) el.textContent = value;
  };

  function updateStats() {
    if (!cameras.length) return;
    set("stat-stations", cameras.length);
    set("stat-live", cameras.filter(isCameraPlayable).length);
  }

  async function updateSystemStatus() {
    let online = false;
    try { online = (await fetch("/health", { cache: "no-store" })).ok; } catch (e) { /* offline */ }
    const el = document.getElementById("system-status");
    el.classList.toggle("is-offline", !online);
    el.textContent = online ? "System Online" : "System Offline";
  }

  document.addEventListener("click", e => {
    document.querySelectorAll(".user-menu[open]").forEach(menu => {
      if (!menu.contains(e.target)) menu.open = false;
    });
  });

  setInterval(updateStats, 1000);
  setInterval(updateSystemStatus, 15000);
  updateSystemStatus();
})();
