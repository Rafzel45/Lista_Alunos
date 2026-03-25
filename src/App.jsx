import Separation from "./components/Separation";
import ArrayPush from "./components/ArrayPush";
import ArrayUnshift from "./components/Arrayunshift";
import ArrayUpdate from "./components/ArrayUpdate";
import ListaAlunos from "./components/ListaAlunos";

export default function App(){
  return(
    <div style={{margin: "20px"}}>
    <h1>Sistema de Alunos</h1>
    <h3>Mini projeto React</h3>
    <div class="lista">
    <ListaAlunos></ListaAlunos>
    </div>
    </div>
  )
}