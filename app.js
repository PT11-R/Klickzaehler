const STORAGE_KEY = 'klickzaehler-count';
const countOutput = document.querySelector('#count');
const countButton = document.querySelector('#count-button');
const saveStatus = document.querySelector('#save-status');
const numberFormat = new Intl.NumberFormat('de-DE');

function loadCount() {
  try {
	const storedCount = localStorage.getItem(STORAGE_KEY);
	if (storedCount === null) return 0;

	const count = Number(storedCount);
	if (!Number.isSafeInteger(count) || count < 0) {
	  throw new Error('Der gespeicherte Zählerstand ist ungültig.');
	}
	return count;
  } catch (error) {
	console.error('Zählerstand konnte nicht geladen werden:', error);
	saveStatus.textContent = 'Der gespeicherte Zählerstand konnte nicht geladen werden.';
	return 0;
  }
}

let count = loadCount();
countOutput.textContent = numberFormat.format(count);

countButton.addEventListener('click', () => {
  if (count === Number.MAX_SAFE_INTEGER) {
	saveStatus.textContent = 'Der Zähler hat den maximalen sicheren Wert erreicht.';
	return;
  }

  count += 1;
  countOutput.textContent = numberFormat.format(count);

  try {
	localStorage.setItem(STORAGE_KEY, String(count));
	saveStatus.textContent = 'Dein Zähler wird auf diesem Gerät gespeichert.';
  } catch (error) {
	console.error('Zählerstand konnte nicht gespeichert werden:', error);
	saveStatus.textContent = 'Der Zähler läuft weiter, kann aber nicht gespeichert werden.';
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
	navigator.serviceWorker.register('./service-worker.js').catch((error) => {
	  console.error('Der Offline-Modus konnte nicht eingerichtet werden:', error);
	});
  });
}
