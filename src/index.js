import "./styles.css";
import { loadHome as loadHome } from './home.js';
import loadMenu from './menu.js';
import loadContact from './contact.js';

const content = document.querySelector('#content');
const headerText = document.querySelector('.header-text')

function setActiveTab(loadPage) {
    content.innerHTML = '';
    content.className = '';
    loadPage(content, headerText);
}

document.querySelector('#homeBtn').addEventListener('click', () => setActiveTab(loadHome));
document.querySelector('#menuBtn').addEventListener('click', () => setActiveTab(loadMenu));
document.querySelector('#contactBtn').addEventListener('click', () => setActiveTab(loadContact));

setActiveTab(loadHome);