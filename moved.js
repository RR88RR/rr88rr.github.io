// Picks up the replacement sw.js, which retires the old offline copy.
if ("serviceWorker" in navigator) navigator.serviceWorker.getRegistration("./").then(r => r && r.update()).catch(() => {});
