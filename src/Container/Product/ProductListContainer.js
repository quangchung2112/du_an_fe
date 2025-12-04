import { useEffect, useState } from "react";
import { apiGetAllProducts, apiDeleteProduct } from "../../API/ApiProduct";

import { toast } from "react-toastify";
import ProductTable from "./../../Component/Admin/Product/ProductTable";

export default function ProductListContainer() {
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    try {
      const res = await apiGetAllProducts(1, 20);
      if (res?.success) setProducts(res?.result.content);
    } catch (err) {
      console.log("Có lỗi");
      toast.error("Có lỗi.Vui lòng thử lại sau.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Xóa sản phẩm?")) return;
    await apiDeleteProduct(id);
    toast.success("Đã xóa sản phẩm");
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return <ProductTable products={products} onDelete={handleDelete} />;
}
