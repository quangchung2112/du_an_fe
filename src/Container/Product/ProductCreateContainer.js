import { useState } from "react";
import ProductForm from "../../Components/Product/ProductForm";
import { apiCreateProduct } from "../../API/ApiProduct";
import { toast } from "react-toastify";

export default function ProductCreateContainer() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (form) => {
    setLoading(true);
    try {
      await apiCreateProduct(form);
      toast.success("Tạo sản phẩm thành công!");
    } catch (e) {
      toast.error("Lỗi tạo sản phẩm!");
    } finally {
      setLoading(false);
    }
  };

  return <ProductForm onSubmit={handleSubmit} loading={loading} />;
}
