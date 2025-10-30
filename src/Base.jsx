import { useState, useEffect } from "react";
import api from "./apis";
import Note from "./Notes";
import "./all.css";
import { Link } from "react-router-dom";
import { useActionState } from "react";
import LoadingIndicator from "./LoadingIndicator";
import Search from "./Search";

function Base() {
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");

  const handleValidate = () => {
    let titlevalid = title;
    let contentvalid = content;

    if (titlevalid.length < 6 || titlevalid.length >= 10 || titlevalid === "") {
      return {
        error:
          "Title must be less than 10 and  greator than 5  and can't be  empty  ",
        usernamevalid: titlevalid,
        passwordvalid: contentvalid,
      };
    } else if (
      contentvalid.length < 6 ||
      contentvalid.length >= 40 ||
      contentvalid === ""
    ) {
      return {
        error:
          "Content must be less than 40 and  greator than 5  and can't be empty  ",
        usernamevalid: titlevalid,
        passwordvalid: contentvalid,
      };
    } else {
      return { message: "fine ✅ " };
    }
  };
  handleValidate();
  const validationResult = handleValidate();

  useEffect(() => {
    getNotes();
  }, []);

  const getNotes = () => {
    api
      .get("/api/notes/")
      .then((res) => res.data)
      .then((data) => {
        setNotes(data.results);
        console.log(data.results);
      })
      .catch((err) => alert(err));
  };

  const deleteNote = (id) => {
    api
      .delete(`/api/notes/delete/${id}/`)
      .then((res) => {
        if (res.status === 204) alert("Note deleted!");
        else alert("Failed to delete note.");
        getNotes();
      })
      .catch((error) => alert(error));
  };

  const createNote = () => {
    // e.preventDefault();
    // handleValidate();

    api
      .post("/api/notes/", { content, title })
      .then((res) => {
        if (res.status === 201) alert("Note created!");
        else alert("Failed to make note.");
        getNotes();
        console.log(data);
      })
      .catch((err) => alert("invalid input"));
  };

  const [data, action, pending] = useActionState(createNote, undefined);

  return (
    <div>
      <div
        className="m-auto flex
       justify-between bg-green-300 px-40 py-4"
      >
        <p>Notes</p>
        <p>
          <Link to={"logout"}>Logout</Link>
        </p>
      </div>
      <Search />

      <h2 className="m-auto text-center  p-4">Create a Note</h2>

      <form action={action} className="border-2 border-green-300 mb-8">
        <label htmlFor="title">Title:</label>
        <br />
        <input
          className="outline-none"
          type="text"
          id="title"
          name="title"
          required
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />
        <label htmlFor="content">Content:</label>
        <br />
        <textarea
          className="outline-none"
          id="content"
          name="content"
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>
        <br />
        <span className={"text-green-600 "}>
          {validationResult?.message && (
            <span>{validationResult.message} </span>
          )}
        </span>
        <span className={"text-red-600 p-2"}>
          {validationResult?.error && <span>{validationResult.error} </span>}
        </span>
        <div className="m-auto text-center align-middle flex justify-center">
          {pending && <LoadingIndicator />}
        </div>
        <input type="submit" value="Submit" disabled={pending}></input>
      </form>
      <hr className="bg-red-300" />
    </div>
  );
}

export default Base;

export const Home = () => {
  return (
    <>
      <p>Hello Home</p>
    </>
  );
};
