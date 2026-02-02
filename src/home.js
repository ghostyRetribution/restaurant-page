import sharkImage from './shark.jpg';
function homeTab() {
	document.querySelector('main').innerHTML = 
		`<div id="home-content">
			<div>
				<header>
					<h1>Welcome to Bancho Sushi!</h1>
					<h3>We sell shark sushi!</h3>
				</header>
				<section>
					<img src="${sharkImage}">
					<a href="https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fdave-the-diver.fandom.com%2Fwiki%2FTiger_Shark&ved=0CBYQjRxqFwoTCLCJ_qLCupIDFQAAAAAdAAAAABAR&opi=89978449">
						Image from Dave the Diver Wiki | Fandom
					</a>
				</section>
			<div>
		</div>`;
}

export { homeTab };