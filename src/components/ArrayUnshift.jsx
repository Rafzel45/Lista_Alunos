import { useState } from "react";
export default function ArrayUnshift(){
    const [lista, setlista] = useState(['B']);

    function adicionarInicio(){
        const novalista = [...lista];
        novalista.unshift("A")
        setlista(novalista)
    }

    function removerInicio(){
        const novalista = [...lista];
        novalista.shift()
        setlista(novalista)

    }

    return(
        <div>
            <h2>Exemplo 02 Unshift Shift</h2>
            <p>{JSON.stringify(lista)}</p>

            <button onClick={adicionarInicio}>Adicionar Ínicio</button>
             <button onClick={removerInicio}>Remover Ínicio</button>

        </div>
    )
}