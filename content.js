(() => {
    const style = document.createElement('style');
    style.id = 'disable-media-preferences';
    (document.head || document.documentElement).appendChild(style);
    let preferences = {};
    function pauseVideos(root) {
        if (!(preferences.disableVideos || preferences.disableAllMedia)) return;
        if (root.matches && root.matches('video')) root.pause();
        if (root.querySelectorAll) root.querySelectorAll('video').forEach(video => video.pause());
    }
    function applyPreferences(data) {
        preferences = data;
        const selectors = [];
        if (data.disableAllMedia) selectors.push('svg', 'img', 'video', 'canvas', '[style*="background-image"]');
        else {
            if (data.disableVideos) selectors.push('video');
            if (data.disableImages) selectors.push('img', '[style*="background-image"]');
            else if (data.disableGIFs) selectors.push('img[src$=".gif" i]', 'img[src*=".gif?" i]', 'img[src*=".gif#" i]');
        }
        style.textContent = selectors.length ? selectors.join(',') + ' { visibility: hidden !important; opacity: 0 !important; }' : '';
        pauseVideos(document);
    }
    chrome.storage.sync.get(['disableVideos','disableImages','disableGIFs','disableAllMedia'], applyPreferences);
    chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'sync') return;
        for (const [key, change] of Object.entries(changes)) preferences[key] = change.newValue;
        applyPreferences(preferences);
    });
    document.addEventListener('play', event => pauseVideos(event.target), true);
    new MutationObserver(records => {
        for (const record of records) record.addedNodes.forEach(pauseVideos);
    }).observe(document.documentElement, {childList:true,subtree:true});
})();
