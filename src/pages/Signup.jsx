import useForm from "../hooks/useForm";

export default function Signup() {
  const { values, handleChange, resetForm } = useForm({ name: "", email: "", password: "" });

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Signup with Name: ${values.name}, Email: ${values.email}`);
    resetForm();
  }

  return (
    <form onSubmit={handleSubmit} style={{ margin: "1rem" }}>
      <h2>📝 Signup</h2>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={values.name}
        onChange={handleChange}
      /><br /><br />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={values.email}
        onChange={handleChange}
      /><br /><br />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={values.password}
        onChange={handleChange}
      /><br /><br />
      <button type="submit">Signup</button>
    </form>
  );
}
