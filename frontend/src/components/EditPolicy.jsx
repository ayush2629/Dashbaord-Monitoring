function EditPolicy({ setPage }) {
  const policies = JSON.parse(localStorage.getItem("policies") || "[]");

  const handleEdit = (policy) => {
    localStorage.setItem("editPolicy", JSON.stringify(policy));
    setPage("create");
  };

  return (
    <div>
      <h2>Edit Policy</h2>

      {policies.map((p) => (
        <div key={p.id} className="card">
          <strong>{p.name}</strong> ({p.tech})
          <br />
          Status: {p.status}
          <br /><br />

          <button onClick={() => handleEdit(p)}>
            Edit
          </button>
        </div>
      ))}

      <button className="back-btn" onClick={() => setPage("home")}>
        Back
      </button>
    </div>
  );
}

export default EditPolicy;