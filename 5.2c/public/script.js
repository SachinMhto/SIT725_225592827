const loadButton = document.querySelector('#load-books');
const list = document.querySelector('#books');
const details = document.querySelector('#details');
const fields = details.querySelector('dl');
const status = document.querySelector('#status');
let requestVersion = 0;

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.json();
}

async function showBook(id, selectedButton) {
  const version = ++requestVersion;
  details.hidden = true;
  list.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
  selectedButton.setAttribute('aria-pressed', 'true');
  status.textContent = 'Loading book details…';

  try {
    const book = await getJson(`/api/books/${encodeURIComponent(id)}`);
    if (version !== requestVersion) return;

    fields.replaceChildren();
    for (const [label, value] of Object.entries({
      Title: book.title,
      Author: book.author,
      Year: book.year,
      Genre: book.genre,
      Summary: book.summary,
      'Price (AUD)': book.price
    })) {
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.textContent = label;
      description.textContent = value;
      fields.append(term, description);
    }
    status.textContent = '';
    details.hidden = false;
  } catch {
    if (version === requestVersion) {
      status.textContent = 'Could not load this book. Please try again.';
    }
  }
}

loadButton.addEventListener('click', async () => {
  requestVersion++;
  loadButton.disabled = true;
  list.replaceChildren();
  details.hidden = true;
  status.textContent = 'Loading books…';

  try {
    const books = await getJson('/api/books');
    for (const book of books) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-pressed', 'false');

      const title = document.createElement('span');
      const price = document.createElement('span');
      title.textContent = book.title;
      price.textContent = `${book.price} AUD`;
      button.append(title, price);
      button.addEventListener('click', () => showBook(book.id, button));
      item.append(button);
      list.append(item);
    }
    status.textContent = books.length ? '' : 'No books found. Run the seed script to populate the catalogue.';
  } catch {
    status.textContent = 'Could not load books. Please try again.';
  } finally {
    loadButton.disabled = false;
  }
});
