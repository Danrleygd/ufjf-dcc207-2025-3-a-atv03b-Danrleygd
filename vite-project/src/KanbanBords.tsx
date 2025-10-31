import type { KanbanBoardType } from "./App";

type  KanbanBoardProps = {
  quadro : KanbanBoardType;
  }

export default function KanbanBord({quadro}: KanbanBoardProps) {
  return (
  <div className="kanban-bord">
    <h1>{quadro.projeto}</h1>
    <div className="colunas"></div>
  </div>
  );
}