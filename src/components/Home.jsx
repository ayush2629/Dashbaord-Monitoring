function Home({ setPage }) {
  return (
    <div>
      <button onClick={() => setPage("create")}>Create Policy</button>
      <button onClick={() => setPage("edit")}>Edit Policy</button>
      <button onClick={() => setPage("delete")}>Delete Policy</button>
    </div>
  );
}

export default Home;