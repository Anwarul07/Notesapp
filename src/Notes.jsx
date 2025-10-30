import React from "react";

function Note({ note, onDelete }) {
  const formattedDate = new Date(note.created_at).toLocaleDateString("en-US");

  return (
    <div className="border-2 border-green-300 p-4 text-center rounded-md flex flex-col justify-center align-middle w-40">
      <p className="w-fit">Id :- {note.id}</p>
      <p className="w-fit">Title :- {note.title}</p>
      <p className="w-fit"> Content :- {note.content}</p>
      <p className="w-fit">Date :-{formattedDate}</p>
      <button
        className=" bg-red-500 my-2 rounded-sm w-full"
        onClick={() => onDelete(note.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default Note;
