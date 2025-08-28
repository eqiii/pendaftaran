import { useState, useTransition } from "react";
import "./App.css";

function SubmitButton({ pending }) {
  return (
    <button type="submit" disabled={pending} className="btn-submit">
      {pending ? "Mendaftar..." : "Daftar"}
    </button>
  );
}

export default function App() {
  const [peserta, setPeserta] = useState([]);
  const [formState, setFormState] = useState({ nama: "", email: "", error: null });
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    setFormState({ ...formState, [e.target.name]: e.target.value, error: null });
  }

  function validate() {
    if (!formState.nama.trim()) return "Nama wajib diisi.";
    if (!formState.email.includes("@")) return "Email tidak valid.";
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const error = validate();
    if (error) {
      setFormState({ ...formState, error });
      return;
    }

    startTransition(async () => {
      setPeserta((prev) => [...prev, { nama: formState.nama, email: formState.email }]);
      await new Promise((res) => setTimeout(res, 1500));
      setFormState({ nama: "", email: "", error: null });
    });
  }

  return (
    <div className="container">
      <div className="form-card">
        <h1 className="title">Formulir Pendaftaran</h1>

        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            name="nama"
            placeholder="Nama"
            value={formState.nama}
            onChange={handleChange}
            className="input"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formState.email}
            onChange={handleChange}
            className="input"
          />
          {formState.error && <p className="error">{formState.error}</p>}
          <SubmitButton pending={isPending} />
        </form>
      </div>

      <div className="list-card">
        <h2 className="subtitle">Daftar Peserta</h2>
        <ul className="list">
          {peserta.map((p, idx) => (
            <li key={idx}>
              {p.nama} <span className="email">({p.email})</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
