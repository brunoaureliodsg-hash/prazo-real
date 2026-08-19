const form = document.getElementById('estimate-form');
const resultCard = document.getElementById('result-card');
const emptyCard = document.getElementById('empty-card');
const resultDays = document.getElementById('result-days');
const resultDate = document.getElementById('result-date');
const resultNote = document.getElementById('result-note');

function parseDateInput(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function isWeekend(date) {
  const day = date.getDay();
  return day === 0 || day === 6;
}

function addWorkingDays(startDate, workingDays) {
  const date = new Date(startDate);

  while (isWeekend(date)) {
    date.setDate(date.getDate() + 1);
  }

  let daysCounted = 1;

  while (daysCounted < workingDays) {
    date.setDate(date.getDate() + 1);
    if (!isWeekend(date)) {
      daysCounted++;
    }
  }

  return date;
}

function formatDate(date) {
  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const startDateValue = document.getElementById('start-date').value;
  const estimatedHours = parseFloat(document.getElementById('estimated-hours').value);
  const dailyHours = parseFloat(document.getElementById('daily-hours').value);
  const bufferPercent = parseFloat(document.getElementById('buffer').value) || 0;

  if (!startDateValue || !estimatedHours || !dailyHours) {
    return;
  }

  const startDate = parseDateInput(startDateValue);
  const totalHours = estimatedHours * (1 + bufferPercent / 100);
  const workingDays = Math.ceil(totalHours / dailyHours);
  const deliveryDate = addWorkingDays(startDate, workingDays);

  resultDays.textContent = `${workingDays} ${workingDays === 1 ? 'dia útil' : 'dias úteis'}`;
  resultDate.textContent = formatDate(deliveryDate);
  resultNote.textContent = `Considerando ${totalHours.toFixed(1)}h totais (com margem de ${bufferPercent}%) e ${dailyHours}h de trabalho por dia.`;

  emptyCard.hidden = true;
  resultCard.hidden = false;
});
