import { MyButton } from "../components/MyButton";
import { useNavigate } from "react-router-dom";

export const Home = ({ tasks }) => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Mis Tareas</h1>
      <MyButton onClick={() => navigate("/agregar")}>+ Nueva Tarea</MyButton>
      
      {/* Renderizado Condicional */}
      {tasks.length === 0 ? (
        <p>No hay tareas pendientes. ¡Disfruta tu día!</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index} style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
              {task.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};