import { useNavigate } from "react-router-dom";
import { MyButton } from "../components/MyButton";

export const Home = ({ tasks, setTasks }) => {
  const navigate = useNavigate();

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    if (window.confirm("¿Deseas eliminar esta tarea del Administrador UTEZ?")) {
      setTasks((prev) => prev.filter((task) => task.id !== id));
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      {}
 <img 
  src="/logo-utez.png" 
  alt="Logo UTEZ" 
  className="uni-logo" 
/>

      <h1>Administrador de Tareas UTEZ</h1>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
        <MyButton onClick={() => navigate("/agregar")} color="#6a6f56">
          + Agregar Nueva Tarea
        </MyButton>
      </div>

      <hr style={{ border: '0', borderTop: '1px solid #e0e7e5', margin: '20px 0' }} />

      {}
      {tasks.length === 0 ? (
        <div className="empty-message">
          <p>📋 No hay tareas registradas.</p>
          <p>Comienza agregando una actividad académica.</p>
        </div>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <span 
                className={`task-text ${task.completed ? 'completed-text' : ''}`}
              >
                {task.text}
              </span>

              <div style={{ display: 'flex', gap: '8px' }}>
                <MyButton 
                  onClick={() => toggleTask(task.id)} 
                  color={task.completed ? "#a2a982" : "#858b6b"}
                >
                  {task.completed ? "Reabrir" : "Hecho"}
                </MyButton>

                <MyButton 
                  onClick={() => deleteTask(task.id)} 
                  color="#6a6f56"
                >
                  🗑️
                </MyButton>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};