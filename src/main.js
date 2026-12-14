import { renderPolls, renderPoll, updatePoll } from './utils/polls.js';

const API_URL = import.meta.env.VITE_API_URL;
const loader = document.querySelector('#loader-fetch');
const listPolls = document.querySelector('#list-polls');
const viewPolls = document.querySelector('#view-polls');
const viewDetails = document.querySelector('#view-details-poll');
const buttonBack = document.querySelector('#button-back-polls');
let timer;

async function showPolls() {
  loader.hidden = false;
  const response = await fetch(`${API_URL}/api/polls`);
  const polls = await response.json();
  renderPolls(polls);
  loader.hidden = true;
}

async function getPoll(id) {
  const response = await fetch(`${API_URL}/api/polls/${id}`);
  return response.json();
}

listPolls.addEventListener('click', async (event) => {
  const button = event.target.closest('.btn-details');
  if (!button) return;

  const id = button.closest('.poll-card').dataset.id;

  loader.hidden = false;
  renderPoll(await getPoll(id));
  viewPolls.hidden = true;
  viewDetails.hidden = false;
  loader.hidden = true;

  timer = setInterval(async () => {
    updatePoll(await getPoll(id));
  }, 5000);
});

buttonBack.addEventListener('click', async () => {
  clearInterval(timer);
  viewDetails.hidden = true;
  viewPolls.hidden = false;
  await showPolls();
});

await showPolls();