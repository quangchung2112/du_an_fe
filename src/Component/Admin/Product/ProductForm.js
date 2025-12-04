import ColorSelector from "./ColorSelector";
import VariantTable from "./VariantTable";
import ImageUploader from "./ImageUploader";
import { useState } from "react";

export default function ProductForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    categoryId: "",
    colors: [],
    variants: [],
    images: [],
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={submit}>
      <div className="mb-3">
        <label>Tên sản phẩm</label>
        <input name="name" onChange={handleChange} className="form-control" />
      </div>

      <div className="mb-3">
        <label>Giá</label>
        <input name="price" onChange={handleChange} className="form-control" />
      </div>

      <ColorSelector form={form} setForm={setForm} />
      <VariantTable form={form} setForm={setForm} />
      <ImageUploader form={form} setForm={setForm} />

      <button className="btn btn-primary mt-3" disabled={loading}>
        {loading ? "Đang xử lý..." : "Tạo sản phẩm"}
      </button>
    </form>
  );
}
