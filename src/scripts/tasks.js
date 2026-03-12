const API = "http://127.0.0.1:3000/api/tasks";

const list = document.getElementById("list");
const form = document.getElementById("form");
const titleInput = document.getElementById("title");
const logoutBtn = document.getElementById("logoutBtn");

const token = localStorage.getItem("taskToken");

// Not logged in? go back
if (!token) {
  window.location.href = "login.html";
}

console.log("taskToken:", localStorage.getItem("taskToken"));

function getUsernameFromToken(token) {
  //Splits the JWT (header.payload.signature) gets the payload and decodes it to normal text
  const load = JSON.parse(atob(token.split(".")[1]));
  return load;
}

const user = getUsernameFromToken(token);
const name = user.username.charAt(0).toUpperCase() + user.username.slice(1);
document.getElementById("tasks").textContent = `${name}'s Tasks`;

logoutBtn?.addEventListener("click", () => {
  localStorage.removeItem("taskToken");
  window.location.href = "login.html";
});

function authHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

async function load() {
  const res = await fetch(API, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.status === 401) {
    localStorage.removeItem("taskToken");
    window.location.href = "login.html";
    return;
  }

  const tasks = await res.json();

  list.innerHTML = "";
  tasks.forEach((t) => {
    const li = document.createElement("li");

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = !!t.done;
    cb.onchange = () => toggleDone(t.id, !t.done);

    const span = document.createElement("span");
    span.textContent = t.title;
    span.style.flex = "1";
    if (t.done) span.style.textDecoration = "line-through";

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => removeTask(t.id);

    li.appendChild(cb);
    li.appendChild(span);
    li.appendChild(del);
    list.appendChild(li);
  });
}

async function addTask(title) {
  await fetch(API, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ title }),
  });
  await load();
}

async function toggleDone(id, done) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ done }),
  });
  await load();
}

async function removeTask(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  await load();
}

form.onsubmit = async (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  titleInput.value = "";
  await addTask(title);
};

load();
