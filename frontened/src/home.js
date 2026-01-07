const token = localStorage.getItem("token");

fetch("http://localhost:3000/profile", {
  headers: {
    "Authorization": token
  }
})
  .then(res => res.json())
  .then(data => {
    console.log(data);
  });

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}
