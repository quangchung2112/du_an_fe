import React from "react";

const RenderPage = ({ totalPage, searchParams, setSearchParams }) => {
  let page = [];

  const handleChangePage = (page) => {
    searchParams.set("page", page);
    setSearchParams(searchParams);
  };

  for (let i = 1; i <= totalPage; i++) {
    page.push(
      <li className="page-item">
        <button
          onClick={() => handleChangePage(i)}
          className={`page-link ${
            +searchParams.get("page") === i && "bg-primary text-white "
          }`}
        >
          {i}
        </button>
      </li>
    );
  }

  return page;
};

export default RenderPage;
