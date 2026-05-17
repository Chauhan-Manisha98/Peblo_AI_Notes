
// "use client";

// import axios from "axios";
// import { useRouter } from "next/navigation";
// import { useState } from "react";

// export default function LoginPage() {
//   const router = useRouter();

//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });

//   const handleLogin = async () => {
//     try {
//       const res = await axios.post("/api/login", form);

//       console.log(res.data);

//       alert("Login Successful");

//       router.push("/dashboard");

//     } catch (error: any) {
//       console.log(error);

//       alert(error.response?.data?.error);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">

//       <div className="w-[400px] bg-white p-8 rounded-2xl shadow-lg">

//         <h1 className="text-3xl font-bold text-center mb-6">
//           Login
//         </h1>

//         <input
//           type="email"
//           placeholder="Email"
//           className="w-full p-3 border rounded-xl mb-4"
//           onChange={(e) =>
//             setForm({ ...form, email: e.target.value })
//           }
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full p-3 border rounded-xl mb-4"
//           onChange={(e) =>
//             setForm({ ...form, password: e.target.value })
//           }
//         />

//         <button
//           onClick={handleLogin}
//           className="w-full bg-black text-white p-3 rounded-xl"
//         >
//           Login
//         </button>

//       </div>

//     </div>
//   );
// }
"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // Added loading state
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("/api/login", form);
      alert("Login Successful");
      router.push("/dashboard");
    } catch (error: any) {
      console.error(error);
      // Fallback message if the server doesn't return a specific error string
      const errorMessage = error.response?.data?.error || "Something went wrong on the server.";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[400px] bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded-xl mb-4"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded-xl mb-4"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={handleLogin}
          disabled={loading} // Prevent double submissions
          className={` cursor-pointer w-full text-white p-3 rounded-xl ${loading ? "bg-gray-400" : "bg-black"}`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </div> 
    </div>
  );
}