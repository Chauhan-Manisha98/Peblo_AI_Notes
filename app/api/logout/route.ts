
import { serialize } from "cookie";
import  { NextResponse} from "next/server";


export async function POST(){
   
    const cookie = serialize("token", "",{
        httpOnly: true,
        secure: false,
        path: "/",
        expires: new Date(0),
    })
    const response = NextResponse.json({
        message: "Logout successful",
    });

    response.headers.set("Set-Cookie", cookie);

    return response;
}