export default function ProductTable({ products, onDelete }) {
  console.log("product", products);
  return (
    <table className="table table-hover mt-3">
      <thead>
        <tr>
          <th>ID</th>
          <th>Tên</th>
          <th>Gender</th>
          <th>Danh mục</th>
          <th>Công cụ</th>
        </tr>
      </thead>

      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p?.category?.gender?.name}</td>
            <td>{p?.category?.name}</td>
            <td>
              <a href={`#`} className="btn btn-warning btn-sm me-2">
                Sửa
              </a>
              <button
                onClick={() => onDelete(p.id)}
                className="btn btn-danger btn-sm"
              >
                Xóa
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
