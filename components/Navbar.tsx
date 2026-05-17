
"use client"

import axios from "axios";
import { useRouter } from "next/navigation";

export default function Navbar(){
    const router = useRouter();

    const handleLogout= async ()=>{
        try{
            await axios.post("/api/logout");

            alert("Logged out");

            router.push("/login")
        }catch(error){
            console.log(error);
        }
    };

    return(
        <>
            <div className="w-full bg-black text-white p-4 flex justify-between items-center">

                <h1 className="text-2xl font-bold">
                    Peblo AI Notes
                </h1>

                <button onClick={handleLogout} 
                className="cursor-pointer bg-red-500 hover:bg-amber-800 px-4 py-2 rounded-xl">
                    Logout
                </button>
            </div>

        </>
    )
}