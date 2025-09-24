// toggle-darkmode.js
class DarkMode extends HTMLElement {
	constructor() {
		super();
		this.innerHTML = `<button id="darkToggle" class="btn">🌙 Dark Mode</button>`;
	}
}
customElements.define("dark-mode", DarkMode);

const html = document.documentElement;
document.querySelector("#darkToggle").addEventListener("click", () => {
	html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
});
