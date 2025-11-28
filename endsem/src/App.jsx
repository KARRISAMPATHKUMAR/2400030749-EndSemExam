import { useState } from "react";

// ============ Custom Hook useForm ============= //
const useForm = (initialValues, onSubmit) => {
  const [formData, setFormData] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    console.log(`Input Changed → ${name}: ${value}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted →", formData);
    if (onSubmit) onSubmit(formData);
  };

  return { formData, handleChange, handleSubmit };
};

// ============ Student Login Form ============= //
const StudentLogin = () => {
  const { formData, handleChange, handleSubmit } = useForm(
    { email: "", password: "" },
    (data) => console.log("Login Successful →", data)
  );

  return (
    <div style={styles.card}>
      <h2>Student Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="email"
          type="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="password"
          type="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />

        <button type="submit" style={styles.btn}>Login</button>
      </form>
    </div>
  );
};

// ============ Student Registration Form ============= //
const StudentRegister = () => {
  const { formData, handleChange, handleSubmit } = useForm(
    { name: "", email: "", password: "", department: "" },
    (data) => console.log("Registration Completed →", data)
  );

  return (
    <div style={styles.card}>
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="email"
          type="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="password"
          type="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          style={styles.input}
        />

        <button type="submit" style={styles.btn}>Register</button>
      </form>
    </div>
  );
};

// ============ Main App Component ============= //
export default function App() {
  return (
    <div style={{ width: "450px", margin: "50px auto", textAlign: "center" }}>
      <StudentLogin />
      <StudentRegister />
    </div>
  );
}

// ============ Basic Styling ============= //
const styles = {
  card: {
    border: "2px solid #bbb",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "10px"
  },
  input: {
    width: "95%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "5px",
    border: "1px solid gray"
  },
  btn: {
    padding: "10px 20px",
    background: "black",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px"
  }
};
