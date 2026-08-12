const API_URL = "https://todo-backend-4-bn1q.onrender.com";


// ======================
// LOGIN
// ======================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const username =
            document.getElementById("username").value;

        const password =
            document.getElementById("password").value;


        const formData = new URLSearchParams();

        formData.append("username", username);
        formData.append("password", password);


        try {

            const response = await fetch(
                `${API_URL}/login`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/x-www-form-urlencoded"
                    },

                    body: formData
                }
            );


            const data = await response.json();


            if (!response.ok) {

                document.getElementById("message").innerText =
                    data.detail || "Login failed";

                return;
            }


            // Save JWT

            localStorage.setItem(
                "token",
                data.access_token
            );


            // Save username

            localStorage.setItem(
                "username",
                username
            );


            window.location.href =
                "dashboard.html";


        } catch (error) {

            document.getElementById("message").innerText =
                "Server error";

            console.error(error);

        }

    });

}


// ======================
// REGISTER
// ======================

const registerForm =
    document.getElementById("registerForm");


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();


            const id =
                document.getElementById("userId").value;

            const username =
                document.getElementById("username").value;

            const password =
                document.getElementById("password").value;


            const userData = {

                id: Number(id),

                username: username,

                password: password

            };


            try {

                const response = await fetch(
                    `${API_URL}/register`,
                    {

                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify(userData)

                    }
                );


                const data =
                    await response.json();


                if (!response.ok) {

                    document.getElementById(
                        "message"
                    ).innerText =
                        data.detail ||
                        "Registration failed";

                    return;

                }


                document.getElementById(
                    "message"
                ).innerText =
                    "Registration successful!";


                setTimeout(function() {

                    window.location.href =
                        "index.html";

                }, 1000);


            } catch (error) {

                document.getElementById(
                    "message"
                ).innerText =
                    "Server error";

                console.error(error);

            }

        }
    );

}


// ======================
// LOGOUT
// ======================

function logout() {

    localStorage.removeItem("token");

    localStorage.removeItem("username");

    window.location.href = "index.html";

}