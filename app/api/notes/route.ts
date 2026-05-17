
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request){
    try{

        const body = await req.json();

        const { title, content} = body;

        //token

        const cookieStore = await cookies();
         
        const token = cookieStore.get("token")?.value;

        if(!token){
            return NextResponse.json(
                {error: "UnAuthorized"},
                {status: 401}
            )
        }

        //verify token
        const decoded : any = jwt.verify(
            token,
            process.env.JWT_SECRET!
        );

        //CREate note
        const note = await prisma.note.create({
            data: {
                title,
                content,
                userId: decoded.id,
            },
        });

        return NextResponse.json({
            success: true,
            data: note,
           message: "Note created successfully",
        });


    }catch(error){
        console.log(error);

        return NextResponse.json(
            {error: "Something went wrong"},
            {status: 500}
        )
    }
}

export async function GET() {
  try {

    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const decoded: any = jwt.verify(
      token,
      process.env.JWT_SECRET!
    );

    // Fetch notes
    const notes = await prisma.note.findMany({
      where: {
        userId: decoded.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
       success: true,
        data: notes,
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {

    const body = await req.json();

    const { id } = body;

    //TOKEN
    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;

    if(!token){
      return NextResponse.json(
        {error: "Unauthorized"},
        {status: 401}
      );
    }
     
    //Verify TOKEN
    const decoded: any = jwt.verify(
      token,
      process.env.JWT_SECRET!
    )

    await prisma.note.deleteMany({
     where: {
      id,
      userId: decoded.id,
      
  },
});

    // await prisma.note.delete({
    //   where: {
    //     id,
    //     userId: decoded.id,
    //   },
    // });

    return NextResponse.json({
      success: true,
      message: "Note deleted Successfully",
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}


export async function PUT(req: Request) {
  try {

    const body = await req.json();

    const { id, title, content } = body;

    //TOKEN 
        const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;

    if(!token){
      return NextResponse.json(
        { error: "Unauthorized"},
        {status: 401}
      );
    }

    //Verify Token
    const decoded: any = jwt.verify(
      token,
      process.env.JWT_SECRET!
    )
    const updatedNote = await prisma.note.update({
      where: {
        id,
        userId : decoded.id,
      },
      data: {
        title,
        content,
      },
    });

    return NextResponse.json({
      success: true,
       data: updatedNote,
       message: "Note updated successfully",

    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}