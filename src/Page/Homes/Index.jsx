import React from "react";
import BannerSlider from "../../Pages/BannerSlider/BannerSlider";
// import BrandList from "../../Pages/BrandList/BrandList";
import { SendOtpFn } from "../../Service/Login";
import BrandList from "../../Pages/ BrandList/ BrandList";

const Index = () => {
  return (
    <>
      <BannerSlider />
      <BrandList />
      {/* <SendOtpFn/> */}
    </>
  );
};

export default Index;
