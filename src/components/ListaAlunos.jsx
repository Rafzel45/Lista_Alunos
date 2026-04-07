import { useState } from "react";



export default function ListaAlunos(){
    const [Lista, setlista] = 
    useState(["José", "Marcos", "Lucas", "Maria"])

    function alterarSegundo(){
        const novaLista = [...Lista];
        novaLista[1] = "Leonardo";
        setlista(novaLista)
        alert('Você alterou a segunda pessoa da Lista')
    }

        function adicionarInicio(){
        const novalista = [...Lista];
        novalista.unshift("Luisa")
        setlista(novalista)
        alert('Você adiciounou ao início da Lista')

    }

    function removerInicio(){
        const novalista = [...Lista];
        novalista.shift()
        setlista(novalista)
        alert('Você removeu do início da Lista')

    }

        function adicionar(){
        setlista([...Lista, "Marcela"]);
        alert('Você adiciounou à Lista')
    }

    function remover(){
        setlista(Lista.slice(0,-1))
        alert('Você removeu da Lista')
    }

    return(
        <div>


            <p>{Lista.join(', ')}</p>
            
            <button class="clique" onMouseUp={adicionarInicio}>Adicionar aluno no inicio</button>
            <button class="clique" onMouseUp={removerInicio}>Remover aluno no inicio</button>
            <button class="clique" onMouseUp={adicionar}>Adicionar aluno no final</button>
            <button class="clique" onMouseUp={remover}>Remover aluno no final</button>
            <button class="clique" onMouseUp={alterarSegundo}>Alterar segundo aluno</button>
            

        </div>
    )
}