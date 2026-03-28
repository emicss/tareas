import { useNavigate } from "react-router-dom";
import { MyButton } from "../components/MyButton";

export const Home = ({ tasks, setTasks }) => {
  const navigate = useNavigate();

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    if (window.confirm("¿Seguro que quieres borrar esta tarea?")) {
      setTasks(prev => prev.filter(task => task.id !== id));
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h1>Lista de Tareas</h1>
      <MyButton onClick={() => navigate("/agregar")} color="#28a745">
        + Agregar Nueva
      </MyButton>

      <hr style={{ margin: '20px 0' }} />

      {}
      {tasks.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#666', marginTop: '40px' }}>
          <p>🚀 ¡No hay tareas pendientes! Agrega una para comenzar.</p>
        </div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tasks.map((task) => (
            <li 
              key={task.id} 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px',
                borderBottom: '1px solid #eee',
                backgroundColor: task.completed ? '#f9f9f9' : 'white'
              }}
            >
              <span style={{ 
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? '#aaa' : '#333',
                flexGrow: 1
              }}>
                {task.text}
              </span>

              <div>
                <MyButton 
                  onClick={() => toggleTask(task.id)} 
                  color={task.completed ? "#ffc107" : "#007bff"}
                >
                  {task.completed ? "Deshacer" : "Completar"}
                </MyButton>

                <MyButton 
                  onClick={() => deleteTask(task.id)} 
                  color="#dc3545"
                >
                  Borrar
                </MyButton>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};