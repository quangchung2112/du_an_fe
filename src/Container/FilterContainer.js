import React, { use, useEffect, useState } from "react";
import FilterComponent from "../Component/FilterComponent/FilterComponent";

const FilterContainer = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isOpenFilterPrices, setIsOpenFilterPrices] = useState(false);
  const [isOpenFilterColors, setIsOpenFilterColors] = useState(false);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);

  const handleSelectColor = (color) => {
    setSelectedColors(
      (prev) =>
        prev.includes(color)
          ? prev.filter((c) => c !== color) // bỏ chọn
          : [...prev, color] // thêm chọn
    );
  };

  const handleSelectPrice = (id) => {
    setSelectedPrices(
      (prev) =>
        prev.includes(id)
          ? prev.filter((price) => price !== id) // bỏ chọn
          : [...prev, id] // chọn
    );
  };
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = "15px";
      document.getElementsByClassName("layout-header")[0].style.paddingRight =
        "15px";
    } else {
      document.body.style.overflow = "auto";
      document.body.style.paddingRight = "0px";
      document.getElementsByClassName("header-shadow")[0].style.paddingRight =
        "0px";
    }
  }, [isOpen]);

  return (
    <>
      <FilterComponent
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        selectedColors={selectedColors}
        selectedPrices={selectedPrices}
        handleSelectColor={handleSelectColor}
        handleSelectPrice={handleSelectPrice}
        setSelectedColors={setSelectedColors}
        setSelectedPrices={setSelectedPrices}
        isOpenFilterColors={isOpenFilterColors}
        isOpenFilterPrices={isOpenFilterPrices}
        setIsOpenFilterColors={setIsOpenFilterColors}
        setIsOpenFilterPrices={setIsOpenFilterPrices}
      />
    </>
  );
};

export default FilterContainer;
