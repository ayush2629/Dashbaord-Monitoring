function DeletePolicy({ setPage }) {
  const policies = JSON.parse(localStorage.getItem("policies") || "[]");

  const deletePolicy = (id) => {
    const updated = policies.filter((p) => p.id !== id);
    localStorage.setItem("policies", JSON.stringify(updated));
    window.location.reload();
  };

  return (
    <div>
      <h2>Delete Policy</h2>

      {policies.map((p) => (
        <div key={p.id} className="card">
          <strong>{p.name}</strong> ({p.tech})
          <br />
          <button
            className="delete-btn"
            onClick={() => deletePolicy(p.id)}
          >
            Delete
          </button>
        </div>
      ))}

      <button className="back-btn" onClick={() => setPage("home")}>
        Back
      </button>
    </div>
  );
}

export default DeletePolicy;