import React, { useEffect, useState } from "react";
import api from "./apis";
import LoadingIndicator from "./LoadingIndicator";
import Note from "./Notes";
import Pagination from "./Pagination";

function Search() {
  const [notes, setNotes] = useState([]);
  // const [found, setfound] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const [currPage, setCurrPage] = useState(1);
  const [postPerPage, setPostPerPage] = useState(4);

  const lastPostIndex = currPage * postPerPage;
  const firstPostIndex = lastPostIndex - postPerPage;

  const currpost = notes.slice(firstPostIndex, lastPostIndex);

  const handleInputChange = (event) => {
    setQuery(event.target.value);
    console.log(query);
  };

  const filetrData = () => {
    // let srhdata = notes.filter((e) => e.title.includes(query));

    let srhdata = notes.filter(
      (found) => found.title.includes(query) || found.content.includes(query)
      // found.created_at.includes(query)
      //  found.id.includes(query)
    );
    console.log("searched datas " + srhdata.length);
    return srhdata;
  };

  const getData = () => {
    api
      .get("/api/notes/")
      .then((res) => res.data)
      .then((data) => {
        setNotes(data);
        // setfound(data);
      })
      .catch((err) => alert(err));
  };

  useEffect(() => {
    getData();
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const datads = filetrData();
    setNotes(datads);
    console.log("submit");
    setLoading(false);
  };

  const deleteNote = (id) => {
    api
      .delete(`/api/notes/delete/${id}/`)
      .then((res) => {
        if (res.status === 204) alert("Note deleted!");
        else alert("Failed to delete note.");
        getData();
      })
      .catch((error) => alert(error));
  };

  const hanleClear = () => {
    setQuery("");
  };

  return (
    <>
      <div>
        <div className="">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Search notes"
              value={query}
              onChange={handleInputChange}
              className="border-2 border-black px-2 py-1 outline-none "
            />
            <div className="flex justify-between">
              {loading && <LoadingIndicator />}
              <button className="bg-green-300 px-2 rounded-md h-8">
                Search
              </button>
              <button
                className="bg-green-300 px-2 rounded-md h-8"
                onClick={hanleClear}
              >
                Clear
              </button>
            </div>
          </form>
        </div>

        <div className=" flex flex-wrap gap-8 p-4 w-fit my-8 m-auto justify-center">
          {currpost &&
            currpost.map((e) => (
              <Note
                note={e}
                onDelete={deleteNote}
                key={e.id}
                className="border-2 border-green-300"
              />
            ))}
        </div>
        <Pagination
          totalPosts={notes.length}
          postPerPage={postPerPage}
          setCurrPage={setCurrPage}
          currPage={currPage}
        />
      </div>
    </>
  );
}

export default Search;
