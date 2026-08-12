const API_URL = "https://todo-backend-4-bn1q.onrender.com";


// ==========================
// GET TOKEN
// ==========================

function getToken() {

    return localStorage.getItem("token");

}


// ==========================
// SAVE TOKEN
// ==========================

function saveToken() {

    const token =
        document.getElementById("token").value.trim();


    if (!token) {

        document.getElementById(
            "tokenMessage"
        ).innerText =
            "Please enter a token";

        return;

    }


    localStorage.setItem(
        "token",
        token
    );


    document.getElementById(
        "tokenMessage"
    ).innerText =
        "Token saved successfully";

}


// ==========================
// CHECK LOGIN
// ==========================

const token = getToken();

if (!token) {

    window.location.href = "index.html";

}


// ==========================
// SHOW TOKEN
// ==========================

document.getElementById("token").value =
    token || "";


// ==========================
// CREATE TODO
// ==========================

document.getElementById(
    "todoForm"
).addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();


        const title =
            document.getElementById("title").value;

        const content =
            document.getElementById("content").value;


        try {

            const response = await fetch(
                `${API_URL}/createpost`,
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${getToken()}`

                    },

                    body: JSON.stringify({

                        title: title,

                        content: content

                    })

                }
            );


            const data =
                await response.json();


            if (!response.ok) {

                document.getElementById(
                    "todoMessage"
                ).innerText =
                    data.detail ||
                    "Failed to create todo";

                return;

            }


            document.getElementById(
                "todoMessage"
            ).innerText =
                "Todo created successfully";


            document.getElementById(
                "todoForm"
            ).reset();


            getTodos();


        } catch (error) {

            console.error(error);

        }

    }
);


// ==========================
// GET TODOS
// ==========================

async function getTodos() {

    try {

        const response = await fetch(
            `${API_URL}/getpost`,
            {

                method: "GET",

                headers: {

                    "Authorization":
                        `Bearer ${getToken()}`

                }

            }
        );


        const data =
            await response.json();


        if (!response.ok) {

            console.error(data);

            return;

        }


        displayTodos(data);


    } catch (error) {

        console.error(error);

    }

}


// ==========================
// DISPLAY TODOS
// ==========================

function displayTodos(todos) {

    const todoList =
        document.getElementById("todoList");


    todoList.innerHTML = "";


    if (todos.length === 0) {

        todoList.innerHTML =
            "<p>No todos found.</p>";

        return;

    }


    todos.forEach(todo => {

        const div =
            document.createElement("div");


        div.className =
            "todo-item";


        div.innerHTML = `

            <div>

                <h3>
                    ${todo.title}
                </h3>

                <p>
                    ${todo.content}
                </p>

                <small>
                    ID: ${todo.id}
                </small>

            </div>

            <button
                onclick="deleteTodo(${todo.id})"
            >
                Delete
            </button>

        `;


        todoList.appendChild(div);

    });

}


// ==========================
// DELETE TODO
// ==========================

async function deleteTodo(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this todo?"
        );


    if (!confirmDelete) {
        return;
    }


    try {

        const response = await fetch(
            `${API_URL}/deletepost/${id}`,
            {

                method: "DELETE",

                headers: {

                    "Authorization":
                        `Bearer ${getToken()}`

                }

            }
        );


        if (!response.ok) {

            const data =
                await response.json();

            alert(
                data.detail ||
                "Delete failed"
            );

            return;

        }


        getTodos();


    } catch (error) {

        console.error(error);

    }

}


// ==========================
// UPDATE TODO
// ==========================

async function updateTodo() {

    const id =
        document.getElementById(
            "updateId"
        ).value;


    const title =
        document.getElementById(
            "updateTitle"
        ).value;


    const content =
        document.getElementById(
            "updateContent"
        ).value;


    if (!id) {

        alert("Enter Todo ID");

        return;

    }


    try {

        const response = await fetch(
            `${API_URL}/updatepost/${id}`,
            {

                method: "PUT",

                headers: {

                    "Content-Type":
                        "application/json",

                    "Authorization":
                        `Bearer ${getToken()}`

                },

                body: JSON.stringify({

                    title: title,

                    content: content

                })

            }
        );


        const data =
            await response.json();


        if (!response.ok) {

            alert(
                data.detail ||
                "Update failed"
            );

            return;

        }


        alert(
            "Todo updated successfully"
        );


        getTodos();


    } catch (error) {

        console.error(error);

    }

}


// ==========================
// LOAD TODOS
// ==========================

getTodos();