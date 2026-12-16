chrome.action.onClicked.addListener(async (tab) => {
  if (!tab?.id || !tab.url?.startsWith('https://photos.google.com/')) {
    await chrome.tabs.create({url:'https://photos.google.com/'});
    return;
  }
  try { await chrome.tabs.sendMessage(tab.id, {type:'KIN_FOLK_TOGGLE'}); }
  catch (_) { await chrome.tabs.reload(tab.id); }
});