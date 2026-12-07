document.addEventListener('DOMContentLoaded', () => {
    const keys = ['disableVideos','disableImages','disableGIFs','disableAllMedia'];
    const status = document.getElementById('status');
    chrome.storage.sync.get(keys, data => {
        keys.forEach(key => { document.getElementById(key).checked = Boolean(data[key]); });
    });
    keys.forEach(key => document.getElementById(key).addEventListener('change', event => {
        chrome.storage.sync.set({[key]: event.target.checked}, () => {
            status.textContent = chrome.runtime.lastError ? 'Could not save preferences. Try again.' : 'Preferences saved. Applied to open web pages.';
        });
    }));
});
