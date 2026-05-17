
"use client";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });

  const handleSignup = async () => {

     if (!form.name || !form.email || !form.password) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post("/api/signup", form);

      console.log(res.data);

      alert("Signup Successful");
      //redirect to dashboard
      router.push("/dashboard");
    } catch (error: any) {
      console.log(error);


      const errorMessage =
        error.response?.data?.error || "Something went wrong on the server.";

      alert(errorMessage);


      alert(error.response.data.error);
    }finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="w-[400px] p-8 shadow-lg rounded-2xl">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Signup
        </h1>

        <input
          type="text"
          placeholder="Name"
          value={form.name}
          className="w-full p-3 border rounded-xl mb-4"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          className="w-full p-3 border rounded-xl mb-4"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          className="w-full p-3 border rounded-xl mb-4"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <select
          className="w-full p-3 border rounded-xl mb-4"
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button
          onClick={handleSignup}
          disabled={loading}
          // className="w-full bg-black text-white p-3 rounded-xl"
           className={`w-full text-white p-3 rounded-xl cursor-pointer ${loading ? "bg-gray-400" : "bg-black"}`}

        >
          {loading ? "Creating account..." : "Signup"}

        </button>

      </div>

    </div>
  );
}