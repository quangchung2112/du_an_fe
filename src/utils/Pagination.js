import React from "react";
import { PaginationItem, PaginationLink } from "reactstrap";
import RenderPage from "./RenderPage";

const Pagination = ({ searchParams, setSearchParams, totalPage }) => {
  return (
    <>
      {/* Phân trang */}
      <nav aria-label="...">
        <ul className="pagination my-3">
          {searchParams.get("page") && searchParams.get("page") > 1 && (
            <li className="page-item">
              <button
                onClick={() => {
                  searchParams.set("page", +searchParams.get("page") - 1);
                  setSearchParams(searchParams);
                }}
                className={`page-link`}
              >
                Previous
              </button>
            </li>
          )}

          {
            <RenderPage
              totalPage={totalPage}
              setSearchParams={setSearchParams}
              searchParams={searchParams}
            />
          }
          {searchParams.get("page") && searchParams.get("page") < totalPage && (
            <li className="page-item">
              <button
                onClick={() => {
                  searchParams.set("page", +searchParams.get("page") + 1);
                  setSearchParams(searchParams);
                }}
                className={`page-link`}
              >
                Next
              </button>
            </li>
          )}
        </ul>
      </nav>
      {/* Phân trang */}
    </>
  );
};

export default Pagination;
