const form = document.querySelector('#movie-form');
const submit = form.querySelector('button');
const status = document.querySelector('#status');
const collectionStatus = document.querySelector('#collection-status');
const list = document.querySelector('#movies');

async function request(url, options) {
  const response = await fetch(url, options);
  if (response.status === 204) return;
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}

function movieCard(movie) {
  const column = document.createElement('div');
  column.className = 'col s12 m6 l4';
  column.innerHTML = `
    <article class="card">
      <div class="card-content">
        <h3 class="card-title"></h3>
        <p class="movie-meta"></p>
        <p class="movie-rating"></p>
      </div>
      <div class="card-action">
        <button type="button" class="btn-flat red-text text-darken-3">Delete</button>
      </div>
    </article>`;
  column.querySelector('h3').textContent = movie.title;
  column.querySelector('.movie-meta').textContent = `${movie.genre} · ${movie.releaseYear}`;
  column.querySelector('.movie-rating').textContent = `Rating: ${movie.rating}/10`;

  const button = column.querySelector('button');
  button.setAttribute('aria-label', `Delete ${movie.title}`);
  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      await request(`/api/movies/${movie._id}`, { method: 'DELETE' });
      column.remove();
      collectionStatus.textContent = list.children.length
        ? `Deleted ${movie.title}.`
        : `Deleted ${movie.title}. No movies saved.`;
    } catch (error) {
      collectionStatus.textContent = error.message;
      button.disabled = false;
    }
  });

  return column;
}

async function loadMovies() {
  collectionStatus.textContent = 'Loading movies…';
  try {
    const movies = await request('/api/movies');
    for (const movie of movies) list.append(movieCard(movie));
    collectionStatus.textContent = movies.length ? '' : 'No movies saved.';
  } catch (error) {
    collectionStatus.textContent = `Could not load movies. ${error.message}`;
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submit.disabled = true;
  status.textContent = 'Saving…';

  try {
    const movie = await request('/api/movies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: form.elements.title.value,
        genre: form.elements.genre.value,
        releaseYear: form.elements.releaseYear.valueAsNumber,
        rating: form.elements.rating.valueAsNumber
      })
    });
    list.prepend(movieCard(movie));
    form.reset();
    collectionStatus.textContent = '';
    status.textContent = `Saved ${movie.title}.`;
  } catch (error) {
    status.textContent = error.message;
  } finally {
    submit.disabled = false;
  }
});

submit.disabled = true;
loadMovies().finally(() => { submit.disabled = false; });
