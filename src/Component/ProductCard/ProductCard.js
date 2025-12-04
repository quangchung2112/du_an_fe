import React, { useState } from "react";
import FormatPrice from "../../utils/FormatPrice";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ item }) => {
  const [colorSelected, setColorSelected] = useState(0);
  const navigate = useNavigate();

  const color = item.colors[colorSelected];
  const variant = color.variants[colorSelected];

  const handleChange = (index) => {
    setColorSelected(index);
  };

  return (
    <div
      key={item.product.id}
      className="col-sm-6 col-lg-3"
      onClick={() => navigate(`/products/${item?.product?.id}`)}
    >
      <div className="card product-card">
        <img
          src={color?.thumbColor}
          className="card-img-top"
          alt={item.product.name}
        />

        <div className="card-body">
          <p
            style={{
              fontSize: "20px",
              fontWeight: "600",
              lineHeight: "30px",
            }}
            className="price"
          >
            {FormatPrice(variant.price)}
          </p>

          <h6
            className="card-title"
            style={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              fontSize: "16px",
              fontWeight: "400",
              lineHeight: "24px",
            }}
          >
            {item.product.name}
          </h6>

          <div className="d-flex gap-3">
            {item.colors.map((color, colorIndex) => (
              <div
                style={{
                  borderColor:
                    colorIndex === colorSelected ? "#ffda84" : "transparent",
                  borderWidth: "2px",
                  borderStyle: "solid",
                  borderRadius: "100%",
                  padding: "2px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  key={color.color.id}
                  style={{
                    width: "24px",
                    height: "24px",
                    backgroundColor: color.color.code,
                    borderRadius: "100%",
                  }}
                  onClick={() => handleChange(colorIndex)}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
