import useFetch from "../hooks/useFetch";

export default function Users() {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");

  if (loading) return <p>Loading Users...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data) return <p>No data found</p>;   // ✅ extra safeguard

  return (
    <div>
      <h2>👤 Users</h2>
      <ul>
        {data.map((user) => (
          <li key={user.id}>{user.name} ({user.email})</li>
        ))}
      </ul>
    </div>
  );
}
