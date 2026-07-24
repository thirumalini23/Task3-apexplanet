const fetchBtn = document.getElementById('fetchBtn');
const jokeText = document.getElementById('jokeText');
const loadingText = document.getElementById('loadingText');

async function getJoke() {
  fetchBtn.disabled = true;
  loadingText.classList.remove('hidden');
  jokeText.textContent = '';

  try {
    const response = await fetch('https://v2.jokeapi.dev/joke/Any?safe-mode');

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();

    if (data.type === 'single') {
      jokeText.textContent = data.joke;
    } else {
      jokeText.textContent = `${data.setup} — ${data.delivery}`;
    }

  } catch (error) {
    jokeText.textContent = 'Oops! Could not fetch a joke. Please try again.';
    console.error('Fetch error:', error);
  } finally {
    fetchBtn.disabled = false;
    loadingText.classList.add('hidden');
  }
}

fetchBtn.addEventListener('click', getJoke);