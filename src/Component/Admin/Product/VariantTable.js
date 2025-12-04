export default function VariantTable({ form, setForm }) {
  const addVariant = () => {
    setForm({
      ...form,
      variants: [...form.variants, { size: "", quantity: "" }],
    });
  };

  const update = (i, key, value) => {
    const copy = [...form.variants];
    copy[i][key] = value;
    setForm({ ...form, variants: copy });
  };

  return (
    <div className="mb-3">
      <label>Biến thể sản phẩm</label>

      {form.variants.map((v, i) => (
        <div key={i} className="d-flex gap-3 mb-2">
          <input
            placeholder="Size"
            className="form-control"
            value={v.size}
            onChange={(e) => update(i, "size", e.target.value)}
          />
          <input
            placeholder="Số lượng"
            className="form-control"
            value={v.quantity}
            onChange={(e) => update(i, "quantity", e.target.value)}
          />
        </div>
      ))}

      <button
        type="button"
        className="btn btn-outline-primary"
        onClick={addVariant}
      >
        + Thêm biến thể
      </button>
    </div>
  );
}
