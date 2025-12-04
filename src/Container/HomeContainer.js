import React, { useEffect, useState } from "react";
import HomeComponent from "../Component/Home";
import { getListCategory } from "../API/ApiCategory";
import { toast } from "react-toastify";
const HomeContainer = () => {
  return (
    <>
      <HomeComponent />
    </>
  );
};

export default HomeContainer;
