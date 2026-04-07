import ListaAlunos from "./components/ListaAlunos";
import './components/estilo/estilizacao.css'

export default function App(){
  return(
    <div>
      <div id="react">
        <h1>Sistema de Alunos</h1>
        <h3>Mini projeto React</h3>
      </div>
    
   
      <div id="lista">
        <ListaAlunos></ListaAlunos>
      </div>


      <div id="rodape">
          <h4>Site Desenvolvido Por Rafael Bonaldi e Raphael Negreiro</h4>
      </div>
    </div>

   
  )
}