
import './App.css'
import json from './data.json';
import KanbanBord from './KanbanBords';

const data = json as KanbanBoardType;

export type KanbanBoardType = {
  projeto : string,
  colunas : Array<ColunaType>;
}

export type ColunaType = {
  titulo : string,
  wip : number|null,
  tarefas : Array<CardType>;
}
export type CardType = {
  id : string,
  texto : string,
  progresso : number;
}

function App() {

  return (
    <KanbanBord quadro={data} />
  )
}
export default App
