import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [tytulFilmu, setTytulFilmu] = useState('');
  const [rodzaj, setRodzaj] = useState('');

  function dodajFilm(event) {
    event.preventDefault();
    console.log(`tytul: ${tytulFilmu}; rodzaj: ${rodzaj}`);
  }

  return (
    <main className="formularz-filmow">
      <form onSubmit={dodajFilm}>
        <div className="mb-3">
          <label htmlFor="tytulFilmu" className="form-label">
            Tytuł filmu
          </label>
          <input
            id="tytulFilmu"
            className="form-control"
            type="text"
            value={tytulFilmu}
            onChange={(event) => setTytulFilmu(event.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="rodzaj" className="form-label">
            Rodzaj
          </label>
          <select
            id="rodzaj"
            className="form-select"
            value={rodzaj}
            onChange={(event) => setRodzaj(event.target.value)}
          >
            <option value=""></option>
            <option value="1">Komedia</option>
            <option value="2">Obyczajowy</option>
            <option value="3">Sensacyjny</option>
            <option value="4">Horror</option>
          </select>
        </div>
        <button className="btn btn-primary" type="submit">
          Dodaj
        </button>
      </form>
    </main>
  );
}

export default App;
