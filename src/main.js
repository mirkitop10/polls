import { renderPolls, renderPoll, updatePoll, disableVote } from './utils/polls.js';
import { loadJson, postJson } from './utils/fetch.js';
import { showMessage, hideMessages } from './utils/messages.js';
import { uuid } from './utils/uuid.js';
import { API_URL } from './config.js';

const loader = document.querySelector('#loader-fetch');
const listPolls = document.querySelector('#list-polls');
const viewPolls = document.querySelector('#view-polls');
const viewDetails = document.querySelector('#view-details-poll');
const containerDetails = document.querySelector('#container-details-poll');
const buttonBack = document.querySelector('#button-back-polls');
const formCreate = document.querySelector('#form-create-poll');
let timer;
let currentPollId;

let clientId = localStorage.getItem('pollsClientId');
if (!clientId) {
  clientId = uuid();
  localStorage.setItem('pollsClientId', clientId);
}

async function showPolls() {
  loader.hidden = false;
  try {
    renderPolls(await loadJson(`${API_URL}/api/polls`));
  } catch {
    showMessage('#message-error');
  } finally {
    loader.hidden = true;
  }
}

function getPoll(id) {
  return loadJson(`${API_URL}/api/polls/${id}`);
}

async function openPoll(id) {
  clearInterval(timer);
  currentPollId = id;
  hideMessages();
  loader.hidden = false;

  try {
    renderPoll(await getPoll(id));
    viewPolls.hidden = true;
    viewDetails.hidden = false;

    timer = setInterval(async () => {
      try {
        updatePoll(await getPoll(id));
      } catch {
        showMessage('#message-error');
      }
    }, 5000);
  } catch {
    showMessage('#message-error');
  } finally {
    loader.hidden = true;
  }
}

listPolls.addEventListener('click', (event) => {
  const button = event.target.closest('.btn-details');
  if (!button) return;

  openPoll(button.closest('.poll-card').dataset.id);
});

containerDetails.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.target;
  const button = form.querySelector('button[type="submit"]');
  const optionId = Number(new FormData(form).get('optionId'));

  hideMessages();
  loader.hidden = false;
  button.disabled = true;

  try {
    const poll = await postJson(`${API_URL}/api/polls/${currentPollId}/vote`, { clientId, optionId });
    showMessage('#message-vote-success');
    disableVote();
    updatePoll(poll);
  } catch (error) {
    if (error.code === 'ALREADY_VOTED') {
      showMessage('#message-vote-duplicate');
      disableVote();
    } else {
      showMessage('#message-error');
      button.disabled = false;
    }
  } finally {
    loader.hidden = true;
  }
});

formCreate.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = formCreate.querySelector('button[type="submit"]');
  const formData = new FormData(formCreate);

  const question = formData.get('question').trim();
  const durationMinutes = Number(formData.get('durationMinutes'));
  const options = formData.getAll('options')
    .map((option) => option.trim())
    .filter((option) => option !== '');

  hideMessages();
  loader.hidden = false;
  button.disabled = true;

  try {
    const poll = await postJson(`${API_URL}/api/polls`, { question, durationMinutes, options });
    formCreate.reset();
    await openPoll(poll.id);
  } catch {
    showMessage('#message-error');
  } finally {
    loader.hidden = true;
    button.disabled = false;
  }
});

buttonBack.addEventListener('click', async () => {
  clearInterval(timer);
  hideMessages();
  viewDetails.hidden = true;
  viewPolls.hidden = false;
  await showPolls();
});

await showPolls();