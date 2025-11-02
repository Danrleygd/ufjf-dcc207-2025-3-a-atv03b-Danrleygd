import type { KanbanBoardType } from "./App";
import { Coluna } from "./Coluna";
import './KanbanBord.css';

type KanbanBoardProps = {
  quadro: KanbanBoardType;
};

export default function KanbanBord({ quadro }: KanbanBoardProps) {
  return (
    <div className="kanban-bord">
      <h1>{quadro.projeto}</h1>
      <ul className="colunas">
        {quadro.colunas.map((coluna) => {
          return <Coluna key={coluna.titulo} coluna={coluna} />;
        })}
      </ul>
    </div>
  );
}
