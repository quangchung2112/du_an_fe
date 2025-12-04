import React, { useEffect, useRef, useState } from "react";
import { GoChevronUp } from "react-icons/go";
import { CiFilter } from "react-icons/ci";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { FiPlus } from "react-icons/fi";
import colors from "../../constants/color";
import "./FilterComponent.scss";
import priceOptions from "../../constants/price";
const FilterComponent = ({
  isOpen,
  setIsOpen,
  selectedColors,
  selectedPrices,
  handleSelectPrice,
  handleSelectColor,
  setSelectedColors,
  setSelectedPrices,
  isOpenFilterColors,
  isOpenFilterPrices,
  setIsOpenFilterColors,
  setIsOpenFilterPrices,
}) => {
  const priceRef = useRef(null);
  const colorRef = useRef(null);
  const [priceMaxHeight, setPriceMaxHeight] = useState(0);
  const [colorMaxHeight, setColorMaxHeight] = useState(0);

  // cập nhật chiều cao khi toggle
  useEffect(() => {
    if (isOpenFilterPrices && priceRef.current) {
      setPriceMaxHeight(priceRef.current.scrollHeight);
    } else {
      setPriceMaxHeight(0);
    }
  }, [isOpenFilterPrices]);

  useEffect(() => {
    if (isOpenFilterColors && colorRef.current) {
      setColorMaxHeight(colorRef.current.scrollHeight);
    } else {
      setColorMaxHeight(0);
    }
  }, [isOpenFilterColors]);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center ">
        <div style={{ margin: "20px 0px" }}>
          <button className="border-0 bg-white me-3">Mới nhất</button>
          <button
            style={{ border: "1px solid rgba(0, 0, 0, 0.3)" }}
            className="shadow  radius-4 px-2 py-2 rounded-3"
          >
            Giá
            <span className="mx-2">
              <GoChevronUp />
            </span>
          </button>
        </div>

        <div>
          <button
            style={{ border: "1px solid rgba(0, 0, 0, 0.3)" }}
            className="shadow radius-4 px-3 py-2 rounded-3 bg-white"
            onClick={() => {
              setIsOpen(!isOpen);
            }}
          >
            <span className="me-2">
              <CiFilter />
            </span>
            Lọc
          </button>
        </div>
        {/* {isOpen && ( */}
        <div
          className={`overlay d-flex justify-content-end ${
            isOpen ? "open" : ""
          }`}
          onClick={() => setIsOpen(false)}
        >
          <div
            className={`filter-panel bg-white ${
              isOpen ? "slide-in" : "slide-out"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tiều đề lọc */}
            <div
              className="container d-flex justify-content-between border-bottom align-items-center"
              style={{ paddingBottom: "12px", paddingTop: "12px" }}
            >
              <span className="fs-6 fw-bold">Bộ lọc</span>
              <span
                style={{
                  fontSize: "36px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                }}
                onClick={() => {
                  setIsOpen(false);
                  setSelectedColors([]);
                  setSelectedPrices([]);
                }}
              >
                <IoIosCloseCircleOutline />
              </span>
            </div>
            {/* Tiều đề lọc */}

            {/* Khối 2 lọc về giá */}
            <div className="border-bottom ">
              <div
                className="d-flex justify-content-between  align-items-center"
                style={{ padding: "12px" }}
              >
                <span>Giá</span>
                <span
                  onClick={() => setIsOpenFilterPrices(!isOpenFilterPrices)}
                >
                  <FiPlus />
                </span>
              </div>

              <div
                ref={priceRef}
                className={`filter-price ${isOpenFilterPrices ? "open" : ""}`}
                style={{
                  maxHeight: `${
                    isOpenFilterPrices ? priceMaxHeight + "px" : "0px"
                  }`,
                }}
              >
                <div
                  className="row"
                  style={{ fontSize: "14px", padding: "12px" }}
                >
                  {priceOptions.map((price) => (
                    <div
                      className="col-6"
                      key={price.id}
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        lineHeight: "20px",
                      }}
                    >
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id={price.id}
                          checked={selectedPrices.includes(price.id)}
                          onChange={() => handleSelectPrice(price.id)}
                        />
                        <label className="form-check-label" htmlFor={price.id}>
                          {price.label}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Khối 2 */}

            {/* Khối 3 lọc về màu sắc */}
            <div className="border-bottom ">
              <div
                className="d-flex justify-content-between align-items-center"
                style={{ padding: "12px" }}
              >
                <span>Chọn màu sắc</span>
                <span
                  onClick={() => {
                    setIsOpenFilterColors(!isOpenFilterColors);
                  }}
                >
                  <FiPlus />
                </span>
              </div>

              <div
                ref={colorRef}
                className={`filter-color ${isOpenFilterColors ? "open" : ""}`}
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  padding: "12px",
                  maxHeight: `${
                    isOpenFilterColors ? colorMaxHeight + "px" : "0px"
                  }`,
                }}
              >
                {colors.map((color, index) => {
                  const isSelected = selectedColors.includes(color.code);
                  return (
                    <div
                      key={index}
                      className=" d-flex align-items-center mb-2"
                      style={{
                        cursor: "pointer",
                        border: "1px solid #ddd",
                        padding: "5px",
                        borderRadius: "5px",
                        width: "fit-content",
                        backgroundColor: isSelected ? "#ffc84a" : "transparent",
                      }}
                      onClick={() => handleSelectColor(color.code)}
                    >
                      <div
                        className="me-2"
                        style={{
                          width: "20px",
                          height: "20px",
                          backgroundColor: color.code,
                          border: isSelected ? "none" : "1px solid #ccc",

                          borderRadius: "3px",
                        }}
                      ></div>
                      <span>{color.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Khối 3 */}
          </div>
        </div>
        {/* )} */}
      </div>
    </>
  );
};

export default FilterComponent;
