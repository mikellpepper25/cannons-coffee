const form = document.querySelector("#inquiry-form");
const message = document.querySelector("#message");

function onFormSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObject = Object.fromEntries(data.entries());
  console.log(dataObject);
  message.textContent = `Thank you ${dataObject.name}! We appreciate your interest in ${dataObject.interest}. Your favorite coffee flavor is ${dataObject.flavor} and your comments are ${dataObject.comments}. We will soon contact you at ${dataObject.email} or ${dataObject.phone}.`;
  form.style.display = "none";
}

form.addEventListener("submit", onFormSubmit);
