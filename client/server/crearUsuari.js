// /** @type {HTMLInputElement} */
let crearUsuari = document.getElementById("inputCrear");
crearUsuari.addEventListener("click", () => {
  let inputUsername = document.getElementById("inputUsername");
  let inputAge = document.getElementById("inputUsername");
  let inputUniversity = document.getElementById("inputUniversity");

  //TODO Validació dels valors del formulari
  let error = true;
  if (
    inputUsername.textContent.trim() != "" &&
    inputUniversity.textContent.trim() != "" &&
    parseInt(inputAge.textContent) != Nan
  ) {
    error = false;
  }

  let url = URL;
  let data = {
    username: inputUsername.value,
    age: inputAge.value,
    university: inputUniversity.value,
  };

  if (!error) {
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
        document.getElementById("pError").textContent = "Tot correcte";
      });
  } else {
    document.getElementById("pError").textContent = "Error validació";
  }
});
