import {studioTools} from '../studio-tools.js';

const tool = studioTools.find(item => item.id === document.body.dataset.studioTool);
const main = document.querySelector('main');
if (tool && main) {
  main.id ||= 'main';
  main.tabIndex = -1;
  document.title = tool.title + ' | Patch Notes';
  if (!document.querySelector('h1')) {
    const title = document.createElement('h1');
    title.className = 'pn-tool-title';
    title.textContent = tool.title;
    main.prepend(title);
  }

  const chrome = document.createElement('div');
  chrome.className = 'pn-tool-chrome';
  chrome.setAttribute('role', 'banner');
  chrome.innerHTML = `
    <a class="pn-tool-skip" href="#${main.id}">Skip to controls</a>
    <div class="pn-tool-bar">
      <a class="pn-tool-brand" href="../../index.html">
        <img width="36" height="36" src="../../assets/brand/waveform.svg" alt="">Patch Notes
      </a>
      <nav aria-label="Tool navigation" class="pn-tool-links">
        <a href="../../studio.html">Back to Virtual Studio</a>
        <a data-pn-new-tab target="_blank" rel="noopener">Open in new tab</a>
      </nav>
    </div>
    <details class="pn-tool-guide">
      <summary>Classroom guide</summary>
      <div class="pn-tool-guide-layout">
        <div><h2>What you’ll learn</h2><p data-pn-objective></p></div>
        <div><h2>Classroom challenge</h2><p data-pn-challenge></p></div>
      </div>
    </details>
  `;
  chrome.querySelector('[data-pn-new-tab]').href = window.location.href;
  chrome.querySelector('[data-pn-objective]').textContent = tool.objective;
  chrome.querySelector('[data-pn-challenge]').textContent = tool.challenge;
  if (tool.microphone) {
    const note = document.createElement('p');
    note.className = 'pn-tool-mic';
    note.textContent = tool.microphone;
    chrome.append(note);
  }
  document.body.prepend(chrome);
}
