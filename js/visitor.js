/* Count visits in this browser and update the shared footer counter. */

(function () {
  const STORAGE_KEY_STATS = 'rajvenkadam-visitor-stats';
  const SESSION_KEY = 'rajvenkadam-session-registered';
  
  let stats = {
    visitCount: 0,
    firstVisit: null,
    lastVisit: null,
    prevLastVisit: null,
    isReturning: false
  };

  const localData = localStorage.getItem(STORAGE_KEY_STATS);
  if (localData) {
    try {
      const savedStats = JSON.parse(localData);
      if (!savedStats || !Number.isSafeInteger(savedStats.visitCount) || savedStats.visitCount < 0) {
        throw new Error('Stored visit count is invalid.');
      }

      stats = { ...stats, ...savedStats };
      stats.isReturning = true;
    } catch (error) {
      console.warn("Ignoring invalid stored visitor statistics.", error);
    }
  }

  if (!sessionStorage.getItem(SESSION_KEY)) {
    sessionStorage.setItem(SESSION_KEY, 'true');
    stats.visitCount += 1;
    stats.prevLastVisit = stats.lastVisit;
    stats.lastVisit = new Date().toISOString();
    
    if (!stats.firstVisit) {
      stats.firstVisit = new Date().toISOString();
    }
    
    localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
  }

  window.addEventListener('DOMContentLoaded', () => {
    const footerCount = document.getElementById('footer-visitor-val');
    const paddedCount = String(stats.visitCount);

    if (footerCount) footerCount.textContent = paddedCount;
  });
})();
