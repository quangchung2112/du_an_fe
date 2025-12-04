import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./ImageSlider.scss";
import Slider from "react-slick";
const ImageSlider = () => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
  };
  return (
    <Slider {...settings}>
      <div>
        <img
          style={{ height: "480px" }}
          src="https://buggy.yodycdn.com/images/home-banner-dt/5cb81094163b70d0d7765e02a3f11169.webp?width=2880&height=900"
          alt="anh"
        />
      </div>
      <div>
        <img
          style={{ height: "480px" }}
          src="https://buggy.yodycdn.com/images/home-banner-dt/a35e9240c58856e5147c45267cfaf035.webp?width=2880&height=900"
          alt="anh"
        />
      </div>
      <div>
        <img
          style={{ height: "480px" }}
          src="https://buggy.yodycdn.com/images/home-banner-dt/7d7a4bae1802927a2fe9e3d87b49ed96.webp?width=2880&height=900"
          alt="anh"
        />
      </div>
    </Slider>
  );
};

export default ImageSlider;
