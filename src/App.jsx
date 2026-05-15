import { useState } from 'react'
import './App.css'

function App() {
  const [tugas, setTugas] = useState([]);
  const [ketikan, setKetikan] = useState("");

  const tambahTugas = () => {
    if (ketikan.trim() === "") {
      alert("Ketik tugas terlebih dahulu, tugas tidak boleh kosong");
      return;
    } else {
      setTugas([...tugas, ketikan.trim()]);
      setKetikan("");
    }
  };

  const hapusTugas = (index) => {
    const tugasTersisa = tugas.filter((item, indexTugas) => {
      return index !== indexTugas;
    });
    setTugas(tugasTersisa);
  };

  const hapusSemuaTugas = () => {
    setTugas([]);
    setKetikan("");
  };

  return (
    <div className='container'>
      <h2>Aplikasi Todo List</h2>
      
      <div style={{
        display: "flex",
        gap: "8px",
        marginBottom: "10px",
      }}>
        <input
          className='todo-input'
          type='text'
          value={ketikan}
          onChange={(event) => {
            setKetikan(event.target.value);
          }}
        />
        <button onClick={tambahTugas} className="btn btn-tambah">
          Tambah
        </button>
      </div>

      <div>
        {tugas.length === 0 ? (
          <p className="empty-state">Belum ada tugas</p>
        ) : (
          <>
            <ul className="todo-list">
              {tugas.map((item, index) => (
                <li key={index} className="todo-item">
                  <span className="todo-text">{item}</span>
                  <button
                    onClick={() => hapusTugas(index)}
                    className="btn btn-hapus">
                    Hapus
                  </button>
                </li>
              ))}
            </ul>
            <button onClick={hapusSemuaTugas} className="btn btn-hapus-semua">
              Hapus Semua Tugas
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default App