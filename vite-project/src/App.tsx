
import './App.css'

type kanbanBord = {
  projeto : string,
  colunas : Array<coluna>;
}

type coluna = {
  titulo : string,
  wip : number|null,
  tarefas : Array<Card>;
}
type Card = {
  id : string,
  texto : string,
  progresso : number;
}

function App() {

  return (
    <h1>Hello world</h1>
  )
}
export default App
