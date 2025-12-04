import React, { useEffect, useState } from "react";
import ListProductByCategoryComponent from "../Component/ListProductByCategoryComponent";
import { useSearchParams } from "react-router-dom";
import FilterComponent from "../Component/FilterComponent/FilterComponent";
import FilterContainer from "./FilterContainer";
import { toast } from "react-toastify";
import { getProductsByCategory } from "../API/ApiCategory";
import { getAllVariantsOfProduct } from "../API/APIProductVariants";

const ListProductByCategoryContainer = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [listProductByCategory, setListProductByCategory] = useState([]);
  const [totalPage, setTotalPage] = useState(0);

  const fetchListProductByCategory = async () => {
    let categoryID = +searchParams.get("categoryId");
    if (categoryID && (!Number.isInteger(categoryID) || categoryID <= 0)) {
      toast.warning("CategoryId không hợp lệ");
      return;
    }

    try {
      setLoading(true);
      let res = await getProductsByCategory(categoryID, page);

      if (res.success === true && res.status === 200) {
        setListProductByCategory(res?.result?.content);
        setTotalPage(res?.result?.totalPages);
      }
    } catch (err) {
      toast.warning("Category không tồn tại");
      setListProductByCategory([]);
    } finally {
      setLoading(false);
    }
  };
  console.log("ca", searchParams.get("categoryId"));
  useEffect(() => {
    fetchListProductByCategory();
  }, [searchParams, page]);

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  return (
    <>
      <div className="border border-1 my-4">
        <div className="container">
          <FilterContainer />
        </div>
      </div>

      <ListProductByCategoryComponent
        totalPage={totalPage}
        handleLoadMore={handleLoadMore}
        hasMore={hasMore}
        page={page}
        loading={loading}
        listProductByCategory={listProductByCategory}
      />
    </>
  );
};

export default ListProductByCategoryContainer;
