import { useState } from "react";
export default function ArrayPush(){
    const[lista, setlista] = useState(["React", "JS"]);

    function adicionar(){
        setlista([...lista, "novo"]);
    }

    function remover(){
        setlista(lista.slice(0,-1))
    }
    
    return(
        <div>

        <p>{JSON.stringify(lista)}</p>
        <button onClick={adicionar}>Adicionar</button>
         <button onClick={remover}>Remover</button>

        </div>

    )
}