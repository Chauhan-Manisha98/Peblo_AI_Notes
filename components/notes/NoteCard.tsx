
"use client";

import { Note } from "@/types/note";

type Props = {
  note: Note;
  onDelete: (id: string) => void;
  onEdit: (note: Note) => void;
  onSummary: (id:string, content: string) => void;
  summaries: Record<string, string>;
};

export default function NoteCard({ note,summaries, onDelete, onEdit, onSummary ,}: Props) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      <h2 className="text-2xl font-bold mb-3">
        {note.title}
      </h2>

      <p className="text-gray-600">
        {note.content}
      </p>

      <button
        onClick={() => onDelete(note.id)}
        className=" cursor-pointer mt-4 bg-red-500 hover:bg-red-800 active:scale-95 transition-all text-white px-4 py-2 rounded-xl shadow-sm"
      >
        Delete
      </button>

      <button
        onClick={() => onEdit(note)}
        className=" cursor-pointer mt-4 ml-3 bg-blue-500 hover:bg-blue-800 active:scale-95 transition-all text-white px-4 py-2 rounded-xl"
      >
        Edit
      </button>

      <button
        onClick={() => onSummary(note.id,note.content)}
        className="cursor-pointer mt-4 ml-3 bg-green-500 hover:bg-green-700 active:scale-95 transition-all text-white px-4 py-2 rounded-xl"
      >
        AI Summary
      </button>

            {summaries?.[note.id] && (
        <div className="mt-3 p-3 bg-green-100 rounded-xl">
          <p className="text-sm text-gray-700">
            {summaries[note.id]}
          </p>
        </div>
      )}


    </div>
  );
}