const URL = "http://localhost:3000/usuaris";

/**
 *
 * @param {Array} dades
 */
function imprimirLlistaUsuaris(dades) {
  html = "<ul>";
  dades.forEach(usuari => {
    html += `<li>${usuari.firstName} ${usuari.lastName} ${usuari.age}</li>`;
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
btnCarregarUsuaris.addEventListener("click", (controlActual, ev) => {
  fetch(URL)
    .then(resposta => {
      //   console.log(resposta);
      return resposta.json();
    })
    .then(dades => {
      console.log(dades);
      imprimirLlistaUsuaris(dades);
    });
});

btnFiltre.addEventListener("click", () => {
  /** @type {HTMLInputElement} */
  let inputFiltreAge = document.getElementById("inputFiltreAge");
  let edatFiltre = Number(inputFiltreAge.value);

  fetch(URL + `?_where={"age":${edatFiltre}`)
    .then(resposta => {
      //   console.log(resposta);
      return resposta.json();
    })
    .then(dades => {
      console.log(dades);
      imprimirLlistaUsuaris(dades);
    });
});
