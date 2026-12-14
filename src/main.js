import { renderPolls } from './utils/polls.js';

const API_URL = import.meta.env.VITE_API_URL;
const loader = document.querySelector('#loader-fetch');

// D. afficher le loader
loader.hidden = false;

// E. demander la liste à l'API (et attendre la réponse)
const response = await fetch(`${API_URL}/api/polls`);

// A. transformer la réponse en objet JavaScript (attendre aussi)
const polls = await response.json();

// C. afficher les sondages avec renderPolls
renderPolls(polls);

// B. cacher le loader
loader.hidden = true;