import { useState } from "react";

function Home() {

  // form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    course: ""
  });

  // update form fields
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // handle form submit
  async function handleSubmit(e) {
    e.preventDefault();   // ⬅️ STOP PAGE REFRESH

    const response = await fetch("http://localhost:5000/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    const result = await response.json();

    if (result.success) {
      alert("Register successfully");

      setForm({
        name: "",
        email: "",
        age: "",
        course: ""
      });
    } else {
      alert("Failed to register student");
    }
  }


  return (
    <div className="max-w-md   mx-auto m-20  p-6 border rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6 text-center text-blue-700">Student Registration</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-3 border mb-3 rounded focus:bg-blue-200"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 border mb-3 rounded focus:bg-blue-200"
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          className="w-full p-3 border mb-3 rounded focus:bg-blue-200"
          required
        />

        <input
          type="text"
          name="course"
          placeholder="Course Name"
          value={form.course}
          onChange={handleChange}
          className="w-full p-3 border mb-3 rounded focus:bg-blue-200"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded mt-3 hover:bg-blue-700 transition focus:bg-green-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default Home;
