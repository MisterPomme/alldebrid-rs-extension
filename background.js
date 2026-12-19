// Sends links to a local AllDebrid RS server.
const DEF = 'http://127.0.0.1:8091';

async function getBase() {
  return new Promise((res) => {
    chrome.storage.local.get(['base'], (o) => res((o && o.base) || DEF));
  });
}

async function post(path, body) {
  const base = await getBase();
  // Ignore errors when the server is unreachable.
  try { await fetch(base + path, { method: 'POST', body: JSON.stringify(body) }); } catch (e) {}
}

const M = (k) => chrome.i18n.getMessage(k);

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: 'adl-root', title: M('menuRoot'), contexts: ['link', 'page'] });
  chrome.contextMenus.create({ id: 'adl-wait', parentId: 'adl-root', title: M('menuWait'), contexts: ['link', 'page'] });
  chrome.contextMenus.create({ id: 'adl-dl', parentId: 'adl-root', title: M('menuDl'), contexts: ['link', 'page'] });
  chrome.contextMenus.create({ id: 'adl-force', parentId: 'adl-root', title: M('menuForce'), contexts: ['link', 'page'] });
});

chrome.contextMenus.onClicked.addListener((info) => {
  const url = info.linkUrl || info.srcUrl || null;
  if (!url) return;
  if (info.menuItemId === 'adl-wait') post('/api/links/add', { urls: [url] });
  else if (info.menuItemId === 'adl-dl') post('/api/add', { urls: [url] });
  else if (info.menuItemId === 'adl-force') post('/api/add', { urls: [url], force: true });
});

chrome.action.onClicked.addListener((tab) => {
  if (tab && tab.url) post('/api/add', { urls: [tab.url] });
});