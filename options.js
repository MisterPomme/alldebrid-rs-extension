// Options page: sets the server URL.
const DEF = 'http://127.0.0.1:8091';
const M = (k) => chrome.i18n.getMessage(k);
document.getElementById('title').textContent = M('optTitle');
document.getElementById('url').textContent = M('optUrl');
document.getElementById('save').textContent = M('optSave');
const inp = document.getElementById('base');
chrome.storage.local.get(['base'], (o) => { inp.value = (o && o.base) || DEF; });
document.getElementById('save').onclick = () => {
  chrome.storage.local.set({ base: inp.value.trim() || DEF }, () => {
    document.getElementById('ok').textContent = 'OK';
    setTimeout(() => document.getElementById('ok').textContent = '', 1200);
  });
};