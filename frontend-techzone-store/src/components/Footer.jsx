import "./Footer.css";

function Footer({ nombreEstudiante }) {
  const fechaActual = new Date().toLocaleDateString("es-CL");

  return (
    <footer className="footer">
      <p>Estudiante: {nombreEstudiante}</p>
      <p>Fecha: {fechaActual}</p>
    </footer>
  );
}

export default Footer;
