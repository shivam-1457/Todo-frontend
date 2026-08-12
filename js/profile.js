const API_URL = "https://todo-backend-4-bn1q.onrender.com";


const token =
    localStorage.getItem("token");


if (!token) {

    window.location.href =
        "index.html";

}


// Show token

document.getElementById(
    "profileToken"
).value = token;


// Get profile

async function getProfile() {

    try {

        const response = await fetch(
            `${API_URL}/profile`,
            {

                method: "GET",

                headers: {

                    "Authorization":
                        `Bearer ${token}`

                }

            }
        );


        const data =
            await response.json();


        if (!response.ok) {

            console.error(data);

            return;

        }


        document.getElementById(
            "profileId"
        ).innerText =
            data.id;


        document.getElementById(
            "profileUsername"
        ).innerText =
            data.username;


    } catch (error) {

        console.error(error);

    }

}


getProfile();


function logout() {

    localStorage.removeItem("token");

    localStorage.removeItem("username");

    window.location.href =
        "index.html";

}