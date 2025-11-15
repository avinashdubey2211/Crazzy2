import React from "react";
import BannerSlider from "../../Pages/BannerSlider/BannerSlider";
// import BrandList from "../../Pages/BrandList/BrandList";
import { SendOtpFn } from "../../Service/Login";
import BrandList from "../../Pages/ BrandList/ BrandList";
import BookAndMore from "../../Pages/Book&More/BookAndMore";
import MobileTablet from "../../Pages/MobileTablet/MobileTablet";
import TvElectronics from "../../Pages/TvElectronics/TvElectronics";
import BannerImg from "../../Pages/BannerImg/BannerImg";
import Banner from "../../Pages/Banner/Banner";
import Laptop from "../../Pages/LaptopAccessories/Laptop";
import Banner2 from "../../Pages/ Banner2/ Banner2";
import Computer from "../../Pages/ComputerPeripherals/Computer";
import Banner3 from "../../Pages/Banner3/Banner3";
import Technology from "../../Pages/SmartTechnology/Technology";
import Banner4 from "../../Pages/ Banner4/ Banner";
import Mobile from "../../Pages/MobileAccessories/Mobile";
import Banner5 from "../../Pages/Banner5/Banner5";
import Fooder from "../../Shared/Fooder/Fooder";

const Index = () => {
  return (
    <>
      <BannerSlider />
      <BrandList />
      {/* <SendOtpFn/> */}
      <BookAndMore />
      <MobileTablet />
      <BannerImg/>
      <TvElectronics />
      <Banner />
      <Laptop />
      <Banner2 />
      <Computer />
      <Banner3 />
      <Technology />
      <Banner4 />
      <Mobile />
      <Banner5 />
      <Fooder/>
    </>
  );
};

export default Index;
