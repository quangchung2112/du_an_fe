import React from "react";

const TabContent = () => {
  const [isHoverActive, setIsHoverActive] = React.useState(0);

  // Mảng dữ liệu sản phẩm
  const products = [
    {
      id: 1,
      name: "Váy đầm maxi BCBG",
      price: "1.249.000 đ",
      image:
        "https://bizweb.dktcdn.net/thumb/large/100/113/556/products/dammaxi.jpg?v=1499356965400",
    },
    {
      id: 2,
      name: "Váy đầm maxi BCBG",
      price: "1.249.000 đ",
      image:
        "https://bizweb.dktcdn.net/thumb/large/100/113/556/products/dammaxi.jpg?v=1499356965400",
    },
    {
      id: 3,
      name: "Váy đầm maxi BCBG",
      price: "1.249.000 đ",
      image:
        "https://bizweb.dktcdn.net/thumb/large/100/113/556/products/dammaxi.jpg?v=1499356965400",
    },
    {
      id: 4,
      name: "Váy đầm maxi BCBG",
      price: "1.249.000 đ",
      image:
        "https://bizweb.dktcdn.net/thumb/large/100/113/556/products/dammaxi.jpg?v=1499356965400",
    },
  ];

  return (
    <div className="row gap-5 m-0">
      {products.map((product, index) => (
        <div key={product.id} className="col border border-1 pt-2">
          <div>
            <img
              onMouseEnter={() => setIsHoverActive(index + 1)}
              onMouseLeave={() => setIsHoverActive(0)}
              src={product.image}
              alt={product.name}
              className="w-100"
              style={{
                height: "322px",
              }}
            />
          </div>

          <div className="my-2">
            <p
              className="text-center"
              style={{
                fontSize: "12px",
                textTransform: "uppercase",
                fontWeight: "500",
              }}
            >
              {product.name}
            </p>
            <p
              className="text-center"
              style={{
                fontSize: "22px",
                color: "#c5113c",
                fontWeight: "bold",
              }}
            >
              {product.price}
            </p>
            <div className="d-flex justify-content-center">
              <button type="button" className="btn btn-primary">
                Mua Hàng
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TabContent;
