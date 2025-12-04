import React, { useEffect, useState } from "react";
import LayoutComponent from "../Component/Layout";
import { getListCategory } from "../API/ApiCategory";
import { toast } from "react-toastify";
import { data } from "react-router-dom";
const LayoutContainer = () => {
  const [listCategory, setListCategory] = useState([]);
  const [listCategoriesNam, setlistCategoriesNam] = useState({});
  const [listCategoriesNu, setlistCategoriesNu] = useState({});

  const fetchListCategory = async () => {
    try {
      let res = await getListCategory();

      if (+res.status === 200 && res.success === true) {
        let categoriesNam = {
          name: "Nam",
          data: [],
        };
        let categoriesNu = {
          name: "Nữ",
          data: [],
        };

        res?.result?.content.forEach((element) => {
          if (element?.gender?.name === "Nam") {
            categoriesNam.data.push(element);
          } else if (element?.gender?.name === "Nữ") {
            categoriesNu.data.push(element);
          }
        });
        setListCategory(res?.result?.content);
        setlistCategoriesNam(categoriesNam);
        setlistCategoriesNu(categoriesNu);
      }
    } catch {
      toast.warning("Có lỗi.Vui lòng thử lại!");
    }
  };

  useEffect(() => {
    fetchListCategory();
  }, []);

  return (
    <LayoutComponent
      listCategory={listCategory}
      listCategoriesNam={listCategoriesNam}
      listCategoriesNu={listCategoriesNu}
    />
  );
};

export default LayoutContainer;
