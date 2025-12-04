import React, { useEffect } from "react";
import FormatPrice from "../utils/FormatPrice";
import RenderPage from "../utils/RenderPage";
import Pagination from "../utils/Pagination";
import colors from "./../constants/color";
import ProductCard from "./ProductCard/ProductCard";

const ListProductByCategoryComponent = ({
  listProductByCategory,
  handleLoadMore,
  hasMore,
  totalPage,
  page,
  loading,
}) => {
  console.log("nhận", listProductByCategory);
  const cleanData = listProductByCategory
    .map((productItem) => {
      // Lọc các màu hợp lệ
      const validColors = productItem.colors.filter(
        (color) => color.variants && color.variants.length > 0
      );

      return {
        ...productItem,
        colors: validColors,
      };
    })
    // Lọc sản phẩm: phải có ít nhất 1 màu hợp lệ
    .filter((productItem) => productItem.colors.length > 0);

  console.log(cleanData);
  return (
    <>
      <div className="container">
        <div className="row">
          <section className="col-md-12">
            <div className="row g-4" id="listProducts">
              {cleanData.map((item, index) => {
                return <ProductCard item={item} />;
              })}
            </div>

            <div>
              {!loading &&
                listProductByCategory &&
                listProductByCategory.length === 0 && <h3>Sản phẩm trống</h3>}
            </div>
          </section>
        </div>

        {/* Khi đang load → hiện spinner ở dưới grid */}
        {loading && (
          <div className="col-12 text-center py-3">
            <div className="spinner-border text-primary"></div>
          </div>
        )}

        {page >= totalPage ? null : (
          <div className="my-3 d-flex justify-content-center">
            <button
              disabled={loading}
              onClick={handleLoadMore}
              className="bg-white rounded-4 py-2 px-3"
            >
              Xem thêm
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default ListProductByCategoryComponent;
