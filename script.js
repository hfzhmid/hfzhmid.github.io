const username = "hfzhmid";

const texts = [
    "Linux Enthusiast",
    "Web Developer",
    "Minecraft Developer",
    "Open Source Explorer"
];

let current = 0;

function updateText(){

    document.getElementById("typing").textContent =
    texts[current];

    current++;

    if(current >= texts.length){
        current = 0;
    }
}

updateText();
setInterval(updateText,2500);

async function loadProfile(){

    const response =
    await fetch(
    `https://api.github.com/users/${username}`);

    const data =
    await response.json();

    document.getElementById("avatar").src =
    data.avatar_url;

    document.getElementById("name").textContent =
    data.name || data.login;

    document.getElementById("githubBtn").href =
    data.html_url;
}

async function loadRepos(){

    const response =
    await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated`);

    const repos =
    await response.json();

    const container =
    document.getElementById("repos");

    repos.slice(0,6).forEach(repo=>{

        container.innerHTML += `
        <div class="repo">

            <h3>${repo.name}</h3>

            <p>
            ${repo.description || "No description"}
            </p>

            <br>

            <a href="${repo.html_url}"
            target="_blank">

            View Project →

            </a>

        </div>
        `;
    });
}

loadProfile();
loadRepos();