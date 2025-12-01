// Page/ProductManagement.jsx
import React, { useState, useEffect } from "react";
import axios from "../config/configAxios";
import "./ProductManagement.css"; 
import { useNavigate } from "react-router-dom";

const ProductManagement = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [searchName, setSearchName] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    star: 1,
    categoryId: 1,
    file: null,
  });
  const categories = [
    { id: 1, name: "Shirts" },
    { id: 2, name: "Pants" },
    { id: 3, name: "Shoes" },
  ];


//   const [categories, setCategories] = useState([]);

// //   Load danh sách category
// const fetchCategories = async () => {
//   try {
//     // Thêm page=0&size=100 để lấy tất cả category
//     const res = await axios.get("/api/v1/categories?page=0&size=100");
//     console.log("Categories:", res.data.result.content); // debug
//     if (res.data.result && res.data.result.content) {
//       setCategories(res.data.result.content);
//     } else {
//       setCategories([]);
//     }
//   } catch (err) {
//     console.error(err);
//   }
// };

  // Load sản phẩm
  const fetchProducts = async () => {
    try {
      let url = searchName
        ? `/api/products/search?name=${searchName}&page=${page}&size=${size}`
        : `/api/products?page=${page}&size=${size}`;
      const res = await axios.get(url);
      setProducts(res.data.result.content);
      setTotalPages(res.data.result.totalPages);
    } catch (err) {
      console.error(err);
    }
  };

//   useEffect(() => {
//   fetchCategories(); // load category 1 lần
// }, []);

useEffect(() => {
  fetchProducts(); // load sản phẩm khi page/searchName thay đổi
}, [page, searchName]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      file: e.target.files[0],
    }));
  };

  const openAddModal = () => {
  setFormData({
    name: "",
    description: "",
    star: 1,
    categoryId: categories.length > 0 ? categories[0].id : 1, // default category
    file: null,
  });
  setIsAddModalOpen(true);
};

  const openEditModal = (product) => {
    setCurrentProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      star: product.star,
      categoryId: product.categoryId,
      file: null,
    });
    setIsEditModalOpen(true);
  };

  // const handleAddProduct = async () => {
  //   try {
  //     const fd = new FormData();
  //     fd.append("name", formData.name);
  //     fd.append("description", formData.description);
  //     fd.append("star", formData.star);
  //     fd.append("categoryId", formData.categoryId);
  //     fd.append("file", formData.file);

  //     await axios.post("/api/products", fd, {
  //       headers: { "Content-Type": "multipart/form-data" },
  //     });
  //     setIsAddModalOpen(false);
  //     fetchProducts();
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };
const handleAddProduct = () => {
  const newProduct = {
    id: products.length + 1,
    name: formData.name,
    description: formData.description,
    categoryName: categories.find(c => c.id == formData.categoryId)?.name || "N/A",
    star: 1,
    url: formData.file ? URL.createObjectURL(formData.file) : "https://via.placeholder.com/50",
  };
  setProducts(prev => [...prev, newProduct]); // thêm sản phẩm mới vào state
  setIsAddModalOpen(false); // đóng modal
  setFormData({ name: "", description: "", categoryId: 1, file: null }); // reset form
};

  const handleUpdateProduct = async () => {
    try {
      const fd = new FormData();
      fd.append("name", formData.name);
      fd.append("description", formData.description);
      fd.append("star", formData.star);
      fd.append("categoryId", formData.categoryId);
      if (formData.file) fd.append("file", formData.file);

      await axios.put(`/api/products/${currentProduct.id}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setIsEditModalOpen(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProduct = async (product) => {
    if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này không?")) return;
    try {
      await axios.delete(`/api/products/${product.id}`);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handlePrevPage = () => {
    if (page > 0) setPage((prev) => prev - 1);
  };
  const handleNextPage = () => {
    if (page < totalPages - 1) setPage((prev) => prev + 1);
  };

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo" onClick={() => navigate("/")}>
          Shop Logo
        </div>
        <ul className="menu">
          <li>Manager User</li>
          <li>Manager Orders</li>
          <li>Manager Category</li>
          <li className="active">Manager Product</li>
          <li>Manager Report</li>
        </ul>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        <h2>Product Management</h2>
        <div className="table-header">
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
          <button onClick={openAddModal}>Add Product</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>ProductName</th>
              <th>CategoryName</th>
              <th>Star</th>
              <th>Description</th>
              <th>Image</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.categoryName}</td>
                <td>{p.star}</td>
                <td>{p.description}</td>
                <td>
                  <img src={p.url} alt={p.name} width={50} />
                </td>
                <td>
                  <button onClick={() => openEditModal(p)}>Edit</button>
                  <button onClick={() => handleDeleteProduct(p)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="pagination">
          <button onClick={handlePrevPage} disabled={page === 0}>
            Prev
          </button>
          <span>
            Page {page + 1} / {totalPages}
          </span>
          <button onClick={handleNextPage} disabled={page >= totalPages - 1}>
            Next
          </button>
        </div>
      </div>

      {/* Modal Add */}
      {isAddModalOpen && (
        <div className="modal">
          <div className="modal-content">
            <h3>Add New Product</h3>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleInputChange}
            />
            <input type="file" name="file" onChange={handleFileChange} />
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleInputChange}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="modal-actions">
              <button onClick={handleAddProduct}>Save</button>
              <button onClick={() => setIsAddModalOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Edit */}
      {isEditModalOpen && (
        <div className="modal">
          <div className="modal-content">
            <h3>Edit Product</h3>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleInputChange}
            />
            <input type="file" name="file" onChange={handleFileChange} />
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleInputChange}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="modal-actions">
              <button onClick={handleUpdateProduct}>Update</button>
              <button onClick={() => setIsEditModalOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;