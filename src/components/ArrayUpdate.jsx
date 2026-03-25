import { useState } from "react"

export default function ArrayUpdate(){
    const [lista, setlista] =
    useState(["maça, banana, laranja"])

    function alterarSegundo(){
        const novaLista = [...lista];
        novaLista[1] = "abacaxi";
        setlista(novaLista)
    }

    return(
        <div>
            <h3>Exemplo 03 Alterar por índice</h3>
            <p>{JSON.stringify(lista)}</p>

            <button onClick={alterarSegundo}>Alterar Índice: </button>
        </div>
    )
}