function signup() {
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("http://localhost:3000/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username,
      email,
      password
    })
  })
    .then(res => res.json())
    .then(data => {
      document.getElementById("msg").innerText = data.message;
    })
    .catch(err => console.error(err));
}
