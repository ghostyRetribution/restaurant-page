import { homeTab}  from './home.js';
import { menuTab } from './menu.js';
import { aboutTab } from './about.js';
import './styles.css';

homeTab();

document.getElementById('home-button').addEventListener('click', () => {
	homeTab();
});

document.getElementById('menu-button').addEventListener('click', () => {
	menuTab();
});

document.getElementById('about-button').addEventListener('click', () => {
	aboutTab();
});