const preferenceKeys = { video: 'disableVideos', image: 'disableImages', gif: 'disableGIFs', all: 'disableAllMedia' };
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.removeAll(() => {
        for (const [type, title] of Object.entries({video:'Toggle videos',image:'Toggle images',gif:'Toggle GIFs',all:'Toggle all media'})) {
            chrome.contextMenus.create({id:type,title,contexts:['page'],documentUrlPatterns:['http://*/*','https://*/*']});
        }
    });
});
function togglePreference(type) {
    const key = preferenceKeys[type];
    if (!key) return;
    chrome.storage.sync.get(key, data => chrome.storage.sync.set({[key]: !data[key]}));
}
chrome.contextMenus.onClicked.addListener(info => togglePreference(info.menuItemId));
chrome.commands.onCommand.addListener(command => {
    const types = {'toggle-videos':'video','toggle-images':'image','toggle-gifs':'gif','toggle-all-media':'all'};
    togglePreference(types[command]);
});
