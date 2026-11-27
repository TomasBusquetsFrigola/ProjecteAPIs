const URL = "http://localhost:3000/users";

/**
 *
 * @param {Array} dades
 */
function imprimirLlistaUsuaris(dades) {
  html = "<ul>";
  dades.forEach(usuari => {
    html += `<li>${usuari.lastName}, 
        ${usuari.firstName} - 
        ${usuari.age} - ${usuari.address.city}</li>`;
  });
  html += "</ul>";
  divLlistaUsuaris.innerHTML = html;
}

/** @type {HTMLButtonElement} */
let btnFiltre = document.querySelector("#btnFiltre");
/** @type {HTMLDivElement} */
let divLlistaUsuaris = document.querySelector("#divLlistaUsuaris");
/** @type {HTMLButtonElement} */
let btnCarregarUsuaris = document.querySelector("#btnCarregarUsuaris");
/** @type {HTMLButtonElement} */
let btnAfegirUsuari = document.getElementById("btnAfegirUsuari");
btnCarregarUsuaris.addEventListener("click", (controlActual, ev) => {
  fetch(URL)
    .then(resposta => {
      console.log(resposta);
      return resposta.json();
    })
    .then(dades => {
      console.log(dades);
      imprimirLlistaUsuaris(dades);
    });
});

btnFiltre.addEventListener("click", () => {
  //Filtrar per el que digui l'input.
  /** @type {HTMLInputElement} */
  let inputFiltreAge = document.getElementById("inputFiltreAge");
  let edatFiltre = inputFiltreAge.value;

  fetch(URL + `?_where={"age":{"eq":${edatFiltre}}}`)
    .then(resposta => {
      console.log(resposta);
      return resposta.json();
    })
    .then(dades => {
      console.log(dades);
      imprimirLlistaUsuaris(dades);
    });
});

btnAfegirUsuari.addEventListener("click", () => {
  window.location.assign("crearUsuari.html");
});
