const localHosts = ["localhost", "127.0.0.1", "[::1]"];

if (location.protocol === "https:" && !localHosts.includes(location.hostname)) {
  const status = document.getElementById("visitor-status");
  const values = document.querySelectorAll("#visitor-stats .visit-counter > span");
  status.textContent = "Loading visitor stats…";

  function showUnavailable() {
    status.textContent = "Visitor stats are temporarily unavailable.";
  }

  const timeout = window.setTimeout(showUnavailable, 8000);
  const observer = new MutationObserver(() => {
    if (![...values].every((value) => value.textContent.trim())) return;
    window.clearTimeout(timeout);
    status.hidden = true;
    observer.disconnect();
  });
  for (const value of values) {
    observer.observe(value, { childList: true, subtree: true });
  }

  const counter = document.createElement("script");
  counter.src = "https://events.vercount.one/js";
  counter.addEventListener("error", () => {
    window.clearTimeout(timeout);
    observer.disconnect();
    showUnavailable();
  }, { once: true });
  document.head.append(counter);
}
