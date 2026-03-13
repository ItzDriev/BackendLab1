const JWT_API = "http://localhost:3000/api";

const output = document.getElementById("jwtOutput");
const testBtn = document.getElementById("jwtTestBtn");

console.log("jwt-test.js loaded");
console.log("button:", testBtn);
console.log("output:", output);

//Test manually through console
//GET THE TOKEN: curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d "{\"username\":\"doe\",\"password\":\"doe\"}"
//TEST THE ROUTE: curl http://localhost:3000/api/jwt-protected -H "Authorization: Bearer TOKEN_HERE"

if (testBtn) {
  testBtn.addEventListener("click", async () => {
    console.log("JWT button clicked");

    const token = localStorage.getItem("taskToken");
    console.log("token:", token);

    if (!token) {
      output.textContent = "No JWT token found. Please login first.";
      return;
    }

    output.textContent = "Testing JWT...";

    try {
      const res = await fetch(`${JWT_API}/jwt-protected`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json().catch(() => ({}));

      output.textContent =
        `Status: ${res.status}\n\n` + JSON.stringify(data, null, 2);
    } catch (err) {
      console.error("JWT fetch error:", err);
      output.textContent = "Error contacting API";
    }
  });
} else {
  console.error("jwtTestBtn not found");
}
