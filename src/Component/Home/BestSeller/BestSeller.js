import React, { useRef } from "react";
import Slider from "react-slick";
import { GrFormPrevious } from "react-icons/gr";
import { GrFormNext } from "react-icons/gr";
import "./BestSeller.scss";
const BestSeller = () => {
  let sliderRef = useRef(null);
  const next = () => {
    sliderRef.slickNext();
  };
  const previous = () => {
    sliderRef.slickPrev();
  };
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
  };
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
    {
      id: 5,
      name: "Váy đầm maxi BCBG",
      price: "1.249.000 đ",
      image:
        "https://bizweb.dktcdn.net/thumb/large/100/113/556/products/dammaxi.jpg?v=1499356965400",
    },
    {
      id: 6,
      name: "Váy đầm maxi BCBG",
      price: "1.249.000 đ",
      image:
        "https://bizweb.dktcdn.net/thumb/large/100/113/556/products/dammaxi.jpg?v=1499356965400",
    },
  ];

  return (
    <div className="slider-container slider-best-seller ">
      <div className="d-flex justify-content-between align-items-center my-3">
        <div>
          <h3 style={{ fontSize: "20px", fontWeight: "500" }}>
            Sản phẩm bán chạy nhất
          </h3>
        </div>
        <div style={{ textAlign: "end" }}>
          <button className="button btn-pre me-3" onClick={previous}>
            <GrFormPrevious />
          </button>
          <button className="button btn-next" onClick={next}>
            <GrFormNext />
          </button>
        </div>
      </div>

      <Slider
        ref={(slider) => {
          sliderRef = slider;
        }}
        {...settings}
      >
        {products.map((product, index) => (
          <div key={index + 1} className="border border-1 pt-2">
            <div>
              <img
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
      </Slider>
    </div>
  );
};

export default BestSeller;
