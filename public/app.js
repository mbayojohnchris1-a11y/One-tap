const $ = (id) => document.getElementById(id);
let jobs = [];

function switchView(view) {
  ['jobs', 'publish', 'messages'].forEach(name => $(name).classList.toggle('hidden', name !== view));
  document.querySelectorAll('.action').forEach(button => button.classList.toggle('selected', button.dataset.view === view));
  if (view === 'jobs') loadJobs();
}
document.querySelectorAll('.action').forEach(button => button.addEventListener('click', () => switchView(button.dataset.view)));

function renderJobs() {
  const city = $('city').value;
  const query = $('search').value.trim().toLowerCase();
  const filtered = jobs.filter(job =>
    (!city || job.city === city) &&
    (!query || `${job.role} ${job.company} ${job.city} ${job.description}`.toLowerCase().includes(query))
  );
  $('count').textContent = `${filtered.length} offre(s)`;
  const list = $('jobList');
  list.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement('p'); empty.className = 'muted'; empty.textContent = 'Aucune offre trouvée pour cette recherche.'; list.append(empty); return;
  }
  filtered.forEach(job => {
    const card = document.createElement('article'); card.className = 'job';
    const info = document.createElement('div');
    const title = document.createElement('h3'); title.textContent = job.role;
    const meta = document.createElement('p'); meta.className = 'meta'; meta.textContent = `${job.company} · ${job.city} · Date limite : ${job.deadline}`;
    const desc = document.createElement('p'); desc.className = 'meta'; desc.textContent = job.description;
    const salary = document.createElement('div'); salary.className = 'salary'; salary.textContent = job.salary || 'Salaire non précisé';
    info.append(title, meta, desc); card.append(info, salary); list.append(card);
  });
}

async function loadJobs() {
  $('jobList').textContent = 'Chargement…';
  try {
    const response = await fetch('/api/jobs');
    if (!response.ok) throw new Error('Impossible de charger les annonces.');
    jobs = await response.json(); renderJobs();
  } catch (error) {
    $('jobList').textContent = 'Le serveur ne répond pas. Lancez le projet avec npm start.';
    $('count').textContent = 'Indisponible';
  }
}

$('city').addEventListener('change', renderJobs);
$('search').addEventListener('input', renderJobs);

$('jobForm').addEventListener('submit', async event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const data = Object.fromEntries(form.entries());
  $('formMessage').textContent = 'Envoi en cours…';
  try {
    const response = await fetch('/api/jobs', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Erreur lors de l’envoi.');
    $('formMessage').textContent = result.message;
    event.currentTarget.reset();
    switchView('jobs');
  } catch (error) {
    $('formMessage').textContent = error.message;
  }
});

loadJobs();
