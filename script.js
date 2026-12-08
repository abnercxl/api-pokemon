const btnPesquisarPoke = document.getElementById('btnpesquisar');
const btnLimparPoke = document.getElementById('btnlimpar');
const resultadoPoke = document.getElementById('resultado');

btnPesquisarPoke.addEventListener("click", event => {
    event.preventDefault();
    const inputPoke = document.getElementById("pokeInput");
    const valorPoke = inputPoke.value.trim();

    if (valorPoke === ""){
        alert("Numero inválido.");
    }

    const url = `https://pokeapi.co/api/v2/pokemon/${valorPoke}`;
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if(data.erro){
                alert("Numero inválido")
                console.error("Numero inválido")
            }
            atribuirCampos(data)
        })

        .catch(erro => {
            console.error("Erro ao buscar o Pokemon");
            alert("Erro ao buscar o Pokemon");
        });

});

function atribuirCampos(data) {
    document.querySelector("#nome").value = data.name;
    document.querySelector("#tipo").value = data.types.map(t => t.type.name) .join(", ");
}
btnLimparPoke.addEventListener(`click`, (event) => {
    event.preventDefault();
    document.querySelector("#pokeInput").value = "";
    document.querySelector("#nome").value = "";
        document.querySelector("#tipo").value = "";    
})