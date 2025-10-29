import '../styles/Alumnos.css';
import Button from './ui/Button.jsx';
import Table from './ui/Table.jsx';

const Alumnos = () => {
  
  const handleInscribirAlumno = () => {
    console.log('Abrir formulario para inscribir alumno');
    // Aquí iría la lógica para abrir el modal/formulario
  };

  const handleEditarAlumno = (id) => {
    console.log('Editar alumno:', id);
    // Aquí iría la lógica para editar
  };

  const handleEliminarAlumno = (id) => {
    console.log('Eliminar alumno:', id);
    // Aquí iría la lógica para eliminar
  };
  // Aqui se definen las columnas que usara el componente Table, para crear la tabla de alumnos


  return (
    <div className='alumnos-container'>
      {/* Header con botones */}
      <div className='alumnos-header'>
        <div className='alumnos-title-section'>
          <h1>Gestión de Alumnos</h1>
          <p>Administra la información de los estudiantes</p>
        </div>
        
          <div className='alumnos-actions'>
            <Button
              buttonContent="Inscribir Alumno" 
              onClick={handleInscribirAlumno}
            />
            
            <Button 
              buttonContent="Filtrar"
              variant="variant-one"
              size="medium"
            />
          </div>
      </div>

      {/* Tabla de alumnos */}
      <div className='alumnos-table-container'>
        <Table />
      </div>
    </div>
  );
};

export default Alumnos;