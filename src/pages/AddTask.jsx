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

    const hasLetter = /[a-zA-Z]/.test(cleanTask);
    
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
    <div style={{ position: 'relative' }}>
      {}
      <img src="/logo-utez.png" alt="Logo UTEZ" className="uni-logo" />
      
      <h1>Nueva Tarea UTEZ</h1>
      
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

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
          <MyButton onClick={() => navigate("/")} color="#858b6b">
            Cancelar
          </MyButton>
          
          <MyButton type="submit" color="#6a6f56">
            Guardar Tarea
          </MyButton>
        </div>
      </form>
    </div>
  );
};