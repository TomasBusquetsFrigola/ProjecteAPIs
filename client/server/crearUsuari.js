// /** @type {HTMLInputElement} */
let crearUsuari = document.getElementById("inputCrear");
crearUsuari.addEventListener("click", () => {
  let inputUsername = document.getElementById("inputUsername");
  let inputAge = document.getElementById("inputUsername");
  let inputUniversity = document.getElementById("inputUniversity");

  //TODO Validació dels valors del formulari

  let url = URL;
  let data = {
    username: inputUsername.value,
    age: inputAge.value,
    university: inputUniversity.value,
  };

  fetch(url, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then(res => res.json())
    .catch(error => console.error("Error: ", error))
    .then(response => console.log("Success: ", response))
    .then(dades => {
      console.log(JSON.stringify(dades));
    });
});
