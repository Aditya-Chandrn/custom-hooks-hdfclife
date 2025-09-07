import useForm from "../hooks/useForm";

export default function Login() {
  const { values, handleChange, resetForm } = useForm({ email: "", password: "" });

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Login with Email: ${values.email}, Password: ${values.password}`);
    resetForm();
  }

  return (
    <form onSubmit={handleSubmit} style={{ margin: "1rem" }}>
      <h2>🔑 Login</h2>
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
      <button type="submit">Login</button>
    </form>
  );
}
