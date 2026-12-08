// Header stats: read-only view of the dashboard's own `cameras` / `globalMode`.
(function () {
  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el && el.textContent !== String(value)) el.textContent = value;
  };

  function updateStats() {
    if (!cameras.length) return;
    const counted = globalMode === "counting"
      ? cameras.filter(c => isCameraPlayable(c) && c.analytics_status === "active")
      : null;
    set("stat-stations", cameras.length);
    set("stat-live", cameras.filter(isCameraPlayable).length);
    set("stat-people", counted ? counted.reduce((sum, c) => sum + (c.people_count || 0), 0).toLocaleString("en-IN") : "—");
    set("stat-risk", counted ? counted.filter(c => /^(alert|high|critical|stampede)$/i.test(c.comp_zone || "")).length : "—");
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
