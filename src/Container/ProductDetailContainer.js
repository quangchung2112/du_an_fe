import React, { useEffect, useState } from "react";

import ProductDetailComponent from "./../Component/ProductDetailComponent/ProductDetailComponent";
import { getDetailProductById } from "../API/ApiProduct";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
const ProductDetailContainer = () => {
  const [detailProduct, setDetailProduct] = useState({});
  const { productId } = useParams();
  const fetchDetailProduct = async (productId) => {
    console.log("có gọi");
    try {
      let res = await getDetailProductById(productId);
      if (res && res?.status === 200 && res?.success === true) {
        setDetailProduct(res?.result);
      }
    } catch (error) {
      console.error("Error fetching product details:", error);
      toast.error("Lỗi khi tải chi tiết sản phẩm");
    }
  };
  useEffect(() => {
    if (productId && Number.isInteger(+productId) && +productId > 0) {
      fetchDetailProduct(productId);
    }
  }, [productId]);

  console.log(detailProduct);

  return <ProductDetailComponent detailProduct={detailProduct} />;
};

export default ProductDetailContainer;
