"use client"
import Navbar from "@/components/Navbar";
import axios from "axios"
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Note } from "@/types/note";
import  api from "@/lib/api";
import SkeletonCard from "@/components/SkeletonCard";
import NoteCard from "@/components/notes/NoteCard";

export default function DashboardPage(){

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("")
    // const [notes, setNotes]= useState<Note[]([]);
    const [notes, setNotes] = useState<Note[]>([]);

    const [notesLoading, setNotesLoading] = useState(true);


    //edit 
    const [editingId, setEditingId] = useState("");
    const [editTitle, setEditTitle] = useState("");
    const [editContent, setEditContent] = useState("");

    //summary
   // const [summary, setSummary] = useState("");
   const [summaries, setSummaries] = useState<Record<string, string>>({});
   const [summaryLoadingId, setSummaryLoadingId] = useState<string | null>(null);

    //search
    const [search, setSearch] = useState("");

    //loading
   // const [loading, setLoading] = useState(false);
   const [creating, setCreating] = useState(false);
   const [updating, setUpdating] = useState(false);

   const [debouncedSearch, setDebouncedSearch] = useState("");

    //fetch notes 
    const fetchNotes = async ()=>{
        try{

          setNotesLoading(true);

          const res = await api.get("/notes");
          setNotes(res.data.data);
            // const res = await axios.get("/api/notes");

         //   setNotes(res.data);
        }catch (error){
          toast.error("Something went wrong");
            console.log(error);
        }finally{
          setNotesLoading(false);
        }
    }

    useEffect(()=>{
        fetchNotes();
    },[])

   useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearch(search);
  }, 300);

  return () => clearTimeout(timer);
}, [search]);

    //createNote
    const handleCreateNote =async ()=>{

      if(!title.trim() || !content.trim()){
        toast.error("Title and Content are required");
        return;
      }
        try{

          //setLoading(true);
          setCreating(true);
          await api.post("/notes", {
              title,
             content,
               });

            //  await axios.post("/api/notes",{
            //     title, 
            //     content,
            // });
          //  console.log(res.data);

            toast.success ("Note Created");
            setTitle("");
            setContent("");

            fetchNotes();

        }catch (error){
          toast.error("Something went wrong");
            console.log(error);
        }finally{
         // setLoading(false);
         setCreating(false);
        }
    }

    const handleDeleteNote = async (id: string) => {
  try {

    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);

    await api.delete("/notes", {
     data: { id },
   });
    // await axios.delete("/api/notes", {
    //   data: {
    //     id,
    //   },
    // });

    toast.success("Note Deleted");

  } catch (error) {
    toast.error("Something went wrong");
    console.log(error);

     fetchNotes();
  }
};

const handleUpdateNote = async () => {

  if (!editTitle.trim() || !editContent.trim()) {
  toast.error("Title and Content are required");
  return;
}

  try {

//setLoading(true);
setUpdating(true);
    await api.put("/notes", {
  id: editingId,
  title: editTitle,
  content: editContent,
});

    // await axios.put("/api/notes", {
    //   id: editingId,
    //   title: editTitle,
    //   content: editContent,
    // });

    toast.success("Note Updated");

    setEditingId("");
    setEditTitle("");
    setEditContent("");

    fetchNotes();

  } catch (error) {
    toast.error("Something went wrong");
    console.log(error);
  }finally {
 // setLoading(false);
     setUpdating(false);

}

};

const handleGenerateSummary = async (noteId: string, content:string)=>{
 
  try{
        setSummaryLoadingId(noteId);


    const res = await axios.post(
      "/api/summary",
      {
        content,
      }
    );
        setSummaries((prev) => ({
      ...prev,
      [noteId]: res.data.summary,
    }));
// setSummary(res.data.summary);
  }catch(error){
    toast.error("Something went wrong");
    console.log(error);
  }finally {
    setSummaryLoadingId(null)
}
}



    return(
        <>
        <div className="min-h-screen bg-gray-100">
            <Navbar/>

        <div className="max-w-6xl mx-auto p-6">

  <div className="bg-white p-8 rounded-2xl shadow-lg mb-10">

          <h1 className="text-3xl font-bold mb-6">
            Create Note
          </h1>


 {/* <h1 className="text-3xl font-bold mb-6">
          Create Note
        </h1> */}


   <input
          type="text"
          placeholder="Title"
          value={title}
          maxLength={100}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded-xl mb-4"
        />

        <textarea
          placeholder="Write your note..."
          value={content}
          maxLength={1000}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-3 border rounded-xl mb-4 h-40"
        />
       
       <p className="text-sm text-gray-500 mb-4">
       {content.length}/1000 characters
      </p>

        <button
       onClick={handleCreateNote}
       // disabled={loading}
       disabled={creating}

        className="bg-black text-white px-6 py-3 rounded-xl disabled:opacity-50 cursor-pointer"
        >
        {creating ? "Creating..." : "Create Note"}
       {/* {loading ? "Creating..." : "Create Note"} */}
       </button>
       
         {/* <button
          onClick={handleCreateNote}
          className="bg-black text-white px-6 py-3 rounded-xl"
        >
          Create Note
          </button> */}

       </div>

       {
  editingId && (
    <div className="bg-yellow-100 p-6 rounded-2xl shadow-lg mb-10">

      <h2 className="text-2xl font-bold mb-4">
        Edit Note
      </h2>


      <input
        type="text"
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
        className="w-full p-3 border rounded-xl mb-4"
      />

      <textarea
        value={editContent}
        onChange={(e) => setEditContent(e.target.value)}
        className="w-full p-3 border rounded-xl mb-4 h-40"
      />

      <button
      onClick={handleUpdateNote}
      // disabled={loading}
      disabled={updating}

      className="bg-black text-white px-6 py-3 rounded-xl disabled:opacity-50 cursor-pointer"
      >
        {updating ? "Updating..." : "Update Note"}
     {/* {loading ? "Updating..." : "Update Note"} */}
      </button>

      {/* <button
        onClick={handleUpdateNote}
        className="bg-black text-white px-6 py-3 rounded-xl"
      >
        Update Note
      </button> */}

    </div>
  )
}


{/* summary */}

   
      {/* {
     summary && (
    <div className="bg-green-100 p-6 rounded-2xl shadow-lg mb-10">

      <h2 className="text-2xl font-bold mb-4">
        AI Summary
      </h2>

      <p className="text-gray-700">
        {summary}
      </p>

    </div>
  )
} */}

    {/* Search */}
    <input type="text" placeholder="Search Notes..." value={search} onChange={(e)=>setSearch(e.target.value)}
    className="w-full p-4 border rounded-2xl mb-8"/>

         {/* Notes List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* {notes.map((note: any) => ( */}
           {notesLoading ? (
             Array(6).fill(0).map((_, i) => (
            <SkeletonCard key={i} />
           ))
           ) :notes.length === 0?(
             <p className="text-gray-500 col-span-full text-center">
                 No notes found. Create your first note 🚀
                 </p>
           ):( 
          notes
          .filter((note: Note)=>{
             return(
              note.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
              note.content.toLowerCase().includes(debouncedSearch.toLowerCase())

              // note.title.toLowerCase().includes(search.toLowerCase())||
              // note.content.toLowerCase().includes(search.toLowerCase())
             )
            })
          
             .map((note: Note)=>(
              
  <NoteCard
          key={note.id}
          note={note}
          summaries = {summaries}
          onDelete={handleDeleteNote}
          onEdit={(note) => {
            setEditingId(note.id);
            setEditTitle(note.title);
            setEditContent(note.content);
          }}
          onSummary={(id, content) => handleGenerateSummary(id, content)}
         // onSummary={handleGenerateSummary}
        />

    //         <div
    //           key={note.id}
    //           className="bg-white p-6 rounded-2xl shadow-lg"
    //         >

    //           <h2 className="text-2xl font-bold mb-3">
    //             {note.title}
    //           </h2>

    //              <p className="text-gray-600">
    //             {note.content}
    //           </p>

    //          <button
    //         onClick={() => handleDeleteNote(note.id)}
    //       className="mt-4 bg-red-500 text-white px-4 py-2 rounded-xl"
    //       >
    //         Delete
    //     </button>

    //        <button
    //          onClick={() => {
    //         setEditingId(note.id);
    //         setEditTitle(note.title);
    //         setEditContent(note.content);
    //         }}
    //       className="mt-4 ml-3 bg-blue-500 text-white px-4 py-2 rounded-xl"
    //        >
    //        Edit
    //       </button>

    //    <button
    //     onClick={() =>
    //    handleGenerateSummary(note.content)
    //  }
    //   className="mt-4 ml-3 bg-green-500 text-white px-4 py-2 rounded-xl"
    //   >
    //    AI Summary
    //   </button>

    //         </div>

          ))
          )}

            </div>

            </div>
        </div>
        </>
    )
}