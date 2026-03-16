const searchBtn = document.querySelector(".search-box button");
const input = document.querySelector(".search-box input");

const avatar = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const bio = document.getElementById("bio");

const followers = document.getElementById("followers");
const following = document.getElementById("following");
const repos = document.getElementById("repos");

const profileLink = document.getElementById("profile-link");

searchBtn.addEventListener("click", getProfile);

input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getProfile();
    }
});

async function getProfile() {

    const username = input.value.trim();

    if (username === "") {
        alert("Please enter a username");
        return;
    }

    try {
        loading.style.display = "block";
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();
        loading.style.display = "none";

        avatar.src = data.avatar_url;
        nameEl.textContent = data.name || data.login;
        bio.textContent = data.bio || "No bio available";

        followers.textContent = `Followers: ${data.followers}`;
        following.textContent = `Following: ${data.following}`;
        repos.textContent = `Repos: ${data.public_repos}`;

        profileLink.href = data.html_url;
        profileLink.textContent = "Visit GitHub Profile";

        input.value = "";

    } catch (error) {

        alert("User not found or something went wrong.");

    }
}