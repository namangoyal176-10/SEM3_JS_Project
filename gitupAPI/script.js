const btn = document.getElementById("btn");
const profile = document.getElementById("profile");

btn.addEventListener("click", getUser);

async function getUser(){

    const username = document.getElementById("username").value.trim();

    if(username===""){

        alert("Please Enter Username");

        return;

    }

    const url = `https://api.github.com/users/${username}`;

    try{

        const response = await fetch(url);

        if(!response.ok){

            profile.innerHTML="<h2>User Not Found</h2>";

            return;

        }

        const data = await response.json();

        profile.innerHTML=`

        <img src="${data.avatar_url}">

        <h2>${data.name || "No Name"}</h2>

        <h3>@${data.login}</h3>

        <p>${data.bio || "No Bio Available"}</p>

        <br>

        <p>Followers : ${data.followers}</p>

        <p>Following : ${data.following}</p>

        <p>Public Repositories : ${data.public_repos}</p>

        <p>Location : ${data.location || "Not Available"}</p>

        <br>

        <a href="${data.html_url}" target="_blank">
            View GitHub Profile
        </a>

        `;

    }

    catch(error){

        profile.innerHTML="<h2>Something Went Wrong</h2>";

        console.log(error);

    }

}