import React from "react";

const Pagination = ({ totalPosts, postPerPage, setCurrPage, currPage }) => {
  let pages = [];

  const End = Math.ceil(totalPosts / postPerPage);
  const Start = 1;
  for (let i = 2; i < Math.ceil(totalPosts / postPerPage); i++) {
    pages.push(i);
  }

  return (
    <>
      <div className=" px-2 mx-2 h-10 flex justify-end gap-2 align-middle">
        <button
          onClick={() => setCurrPage(1)}
          className={
            Start == 1
              ? "border-2 px-2 mt-1 mx-2 border-green-300 bg-green-300 rounded-sm h-7 align-middle flex gap-4"
              : "border-2 px-2 mt-1 mx-2 border-green-300 rounded-sm h-7 align-middle flex gap-4"
          }
        >
          {"<< "}
        </button>
        {pages.map((page, index) => {
          return (
            <button
              key={index}
              onClick={() => setCurrPage(page)}
              className={
                page == currPage
                  ? "border-2 px-2 mt-1 mx-2 border-green-300 bg-green-300 rounded-sm h-7 align-middle flex gap-4"
                  : "border-2 px-2 mt-1 mx-2 border-green-300 rounded-sm h-7 align-middle flex gap-4"
              }
            >
              {page}
            </button>
          );
        })}
        <button
          onClick={() => setCurrPage(End)}
          className={
            End == true
              ? "border-2 px-2 mt-1 mx-2 border-green-300  rounded-sm h-7 align-middle flex gap-4"
              : "border-2 px-2 mt-1 mx-2 border-green-300 bg-green-300 rounded-sm h-7 align-middle flex gap-4"
          }
        >
          {" >> "} {End}
        </button>
      </div>
    </>
  );
};

export default Pagination;
