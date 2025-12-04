export default function ImageUploader({ form, setForm }) {
  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    setForm({ ...form, images: files });
  };

  return (
    <div className="mb-3">
      <label>Ảnh sản phẩm</label>
      <input
        type="file"
        multiple
        className="form-control"
        onChange={handleFiles}
      />
    </div>
  );
}
