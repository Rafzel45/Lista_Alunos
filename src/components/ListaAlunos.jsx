import { useState } from "react";

export default function ListaAlunos(){
    const [Lista, setlista] = 
    useState(["José", "Marcos", "Lucas", "Maria"])

    function alterarSegundo(){
        const novaLista = [...Lista];
        novaLista[1] = "Leonardo";
        setlista(novaLista)
    }

        function adicionarInicio(){
        const novalista = [...Lista];
        novalista.unshift("Luisa")
        setlista(novalista)
    }

    function removerInicio(){
        const novalista = [...Lista];
        novalista.shift()
        setlista(novalista)

    }

        function adicionar(){
        setlista([...Lista, "Marcela"]);
    }

    function remover(){
        setlista(Lista.slice(0,-1))
    }

    return(
        <div style={{margin: "20px", padding: "20px"}}>

            <p>{JSON.stringify(Lista)}</p>
            <button onClick={adicionarInicio}>Adicionar aluno no inicio</button>
            <button onClick={removerInicio}>Remover aluno no inicio</button>
            <button onClick={adicionar}>Adicionar aluno no final</button>
            <button onClick={remover}>Remover aluno no final</button>
            <button onClick={alterarSegundo}>Alterar segundo aluno</button>
            

        </div>
    )
}