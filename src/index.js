import './styles.css';
import { loadHome } from './home.js';
import { ourMenu } from './menu.js';
import { contactUs } from './contact.js';
const homeBtn = document.getElementById('home');
const menuBtn = document.getElementById('menu');
const contactBtn = document.getElementById('contact')

loadHome();

homeBtn.addEventListener('click', loadHome);
menuBtn.addEventListener('click', ourMenu);
contactBtn.addEventListener('click', contactUs);

console.log('It is working twin');