import React, { useEffect, useRef, useState } from "react";
import "./ProductDetailComponent.scss";
import Slider from "react-slick";
import FormatPrice from "../../utils/FormatPrice";

export default function ProductDetailComponent({ detailProduct }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);
  const [selectedColor, setSelectedColor] = useState(0); // index màu
  const [qty, setQty] = useState(1);
  const boxRef = useRef(null);
  const [selectedSize, setSelectedSize] = useState(0); // index size

  const boxHeight = 704;

  // Lấy danh sách ảnh theo màu đang chọn
  const images =
    detailProduct?.colors?.[selectedColor]?.images &&
    detailProduct.colors[selectedColor].images.length > 0
      ? detailProduct.colors[selectedColor].images
      : null;

  // Đảm bảo currentIndex hợp lệ khi đổi màu
  // useEffect(() => {
  //   const count = images ? images.length : 1;
  //   if (currentIndex >= count) {
  //     setCurrentIndex(0);
  //   }
  // }, [selectedColor]); // eslint-disable-line react-hooks/exhaustive-deps

  // Reset slider + đảm bảo thumbnail visible khi đổi màu
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(0);
    }
    ensureThumbVisible(0);
  }, [selectedColor]); // eslint-disable-line react-hooks/exhaustive-deps

  // Hàm đảm bảo thumbnail active luôn nằm trong khung
  const ensureThumbVisible = (idx) => {
    if (!boxRef.current) return;
    const thumb = boxRef.current.querySelector(".pd-thumb");
    // fallback nếu chưa đo được chiều cao thật (VD: ảnh chưa load)
    const itemHeight = thumb?.offsetHeight ? thumb.offsetHeight + 10 : 100; // 90 + 10 margin
    const imagesCount =
      detailProduct?.colors?.[selectedColor]?.images?.length &&
      detailProduct.colors[selectedColor].images.length > 0
        ? detailProduct.colors[selectedColor].images.length
        : 1;

    const totalHeight = itemHeight * imagesCount;
    const maxTranslate = Math.max(totalHeight - boxHeight, 0);

    let translateY = itemHeight * idx - boxHeight / 2 + itemHeight / 2;

    if (translateY < 0) translateY = 0;
    if (translateY > maxTranslate) translateY = maxTranslate;

    boxRef.current.style.transform = `translateY(-${translateY}px)`;
  };

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    beforeChange: (oldIndex, newIndex) => {
      setCurrentIndex(newIndex);
      ensureThumbVisible(newIndex);
    },
  };

  const handleThumbClick = (idx) => {
    setCurrentIndex(idx);
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(idx);
    }
    ensureThumbVisible(idx);
  };

  console.log(detailProduct?.colors?.[selectedColor]);
  return (
    <div className="product-detail-container container mt-5">
      <div className="container row">
        {/* LEFT GALLERY */}
        <div className="col-6 pd-gallery">
          <div
            className="row m-0"
            style={{ height: `${boxHeight}px`, overflow: "hidden" }}
          >
            <div
              className="col-2"
              style={{ overflow: "hidden", height: `${boxHeight}px` }}
            >
              <div
                className="pd-thumb-list"
                ref={boxRef}
                style={{ transition: "transform 0.3s ease" }}
              >
                {images ? (
                  images.map((img, idx) => (
                    <img
                      style={{ marginBottom: "10px", width: "100%" }}
                      key={idx}
                      src={img?.imageUrl}
                      className={`pd-thumb ${
                        currentIndex === idx ? "active" : ""
                      }`}
                      onClick={() => handleThumbClick(idx)}
                      alt=""
                    />
                  ))
                ) : (
                  <img
                    style={{ marginBottom: "10px", width: "100%" }}
                    src={detailProduct?.colors?.[selectedColor]?.thumbColor}
                    className="pd-thumb active"
                    alt=""
                  />
                )}
              </div>
            </div>

            <div className="col-10">
              <Slider {...settings} ref={sliderRef} key={selectedColor}>
                {images ? (
                  images.map((img, idx) => (
                    <div key={idx}>
                      <img
                        src={img?.imageUrl}
                        alt="product"
                        style={{ width: "100%", display: "block" }}
                      />
                    </div>
                  ))
                ) : (
                  <div key="fallback">
                    <img
                      src={detailProduct?.colors?.[selectedColor]?.thumbColor}
                      alt="product"
                      style={{ width: "100%", display: "block" }}
                    />
                  </div>
                )}
              </Slider>
            </div>
          </div>
        </div>

        {/* RIGHT INFO */}
        <div className="col-6 pd-info">
          <h1 className="pd-name">{detailProduct?.product?.name}</h1>
          <p className="pd-price">
            {FormatPrice(
              detailProduct?.colors?.[selectedColor]?.variants?.[0]?.price
            )}
          </p>

          {/* COLOR */}
          <div className="pd-color">
            <strong>Màu:</strong>
            <div>
              {detailProduct?.colors?.map((c, idx) => (
                <button
                  key={idx}
                  className={`pd-color-btn ${
                    selectedColor === idx ? "sel" : ""
                  }`}
                  onClick={() => {
                    setSelectedColor(idx);
                    setCurrentIndex(0); // reset về ảnh đầu tiên của màu mới
                    setSelectedSize(0);
                  }}
                >
                  {c.color.name}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="pd-color">
            <strong>Kích thước:</strong>
            <div>
              {detailProduct?.colors?.[selectedColor]?.variants.map(
                (size, idx) => (
                  <button
                    key={idx}
                    className={`pd-size-btn ${
                      selectedSize === idx ? "sel" : ""
                    }`}
                    onClick={() => setSelectedSize(idx)}
                  >
                    {size?.size}
                  </button>
                )
              )}
            </div>
          </div>

          {/* QUANTITY */}
          <div className="pd-qty">
            <strong>Số lượng:</strong>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) =>
                setQty(
                  parseInt(e.target.value) > 0 ? parseInt(e.target.value) : 1
                )
              }
            />
          </div>

          <button className="pd-add-cart">Thêm vào giỏ</button>

          <div className="pd-desc">
            <h2>Chi tiết sản phẩm</h2>
            <p>{detailProduct?.product?.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
