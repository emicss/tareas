import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MyButton } from "../components/MyButton";
import { MyInput } from "../components/MyInput";

export const AddTask = ({ setTasks }) => {
  const [taskName, setTaskName] = useState("");
  const [error, setError] = useState(""); 
  const navigate = useNavigate();

  const handleSave = (e) => {
    e.preventDefault();

    const cleanTask = taskName.trim();

    if (cleanTask.length === 0) {
      setError("¡Ups! No puedes guardar una tarea vacía o solo con espacios.");
      return;
    }

    
    if (!hasLetter) {
      setError("La tarea debe contener al menos una letra (no solo números o símbolos).");
      return;
    }

    setError("");
    
    setTasks((prevTasks) => [
      ...prevTasks,
      { 
        id: Date.now(), 
        text: cleanTask, 
        completed: false 
      }
    ]);

    navigate("/");
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h1>Nueva Tarea</h1>
      
      <form onSubmit={handleSave}>
        <MyInput
          value={taskName}
          onChange={(e) => {
            setTaskName(e.target.value);
            if (error) setError(""); 
          }}
          placeholder="Ej: Tarea de Calculo..."
          error={error} 
        />

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <MyButton onClick={() => navigate("/")} color="#666">
            Cancelar
          </MyButton>
          
          <MyButton type="submit" color="#28a745">
            Guardar Tarea
          </MyButton>
        </div>
      </form>
    </div>
  );
};