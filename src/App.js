import logo from './logito.jpeg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          ESTE ES MI PRIMER PROYECTO REACT SOY EL ALUMNO ANGEL VILLA
        </p>
        <a
          className="App-link"
          href="https://utd.edu.mx"
          target="_blank"
          rel="noopener noreferrer"
        >
          UTD
        </a>
      </header>
    </div>
  );
}

export default App;
