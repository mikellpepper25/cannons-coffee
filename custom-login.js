const form = document.querySelector("#login-form");
const message = document.querySelector("#welcome-message");

function onFormSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObject = Object.fromEntries(data.entries());
  console.log(dataObject.name);
  console.log(dataObject.email);
  console.log("Password: ********");
  message.textContent = `Welcome, ${dataObject.name}! You are logged in!`;
  form.style.display = "none";
}

form.addEventListener("submit", onFormSubmit);
