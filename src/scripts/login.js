const API = "http://localhost:3000/api";

const loginForm = document.getElementById("loginForm");
const loginMsg = document.getElementById("loginMsg");

const registerForm = document.getElementById("registerForm");
const registerMsg = document.getElementById("registerMsg");

// already logged in?
if (localStorage.getItem("taskToken")) {
  window.location.href = "tasks.html";
}

loginForm.onsubmit = async (e) => {
  e.preventDefault();
  loginMsg.textContent = "";
  registerMsg.textContent = "";

  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;

  try {
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json().catch(() => ({}));

    console.log("Response status:", res.status);
    console.log("Response data:", data);

    if (!res.ok) {
      loginMsg.textContent = data.error || "Login failed";
      return;
    }

    if (!data.token) {
      loginMsg.textContent = "Token missing from response";
      return;
    }

    localStorage.setItem("taskToken", data.token);
    window.location.href = "tasks.html";
  } catch (err) {
    console.error(err);
    loginMsg.textContent = "Unable to reach the API";
  }
};

registerForm.onsubmit = async (e) => {
  e.preventDefault();
  registerMsg.textContent = "";
  loginMsg.textContent = "";

  const username = document.getElementById("registerUsername").value.trim();
  const password = document.getElementById("registerPassword").value;

  try {
    const res = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      registerMsg.textContent = data.error || "Register failed";
      return;
    }

    registerMsg.textContent = "Successfully registered! Now log in.";
  } catch (err) {
    console.error(err);
    registerMsg.textContent = "Unable to reach the API";
  }
};
