import ImageSlider from "./ImageSlider/ImageSlider";
import NavTabs from "./NavTabs/NavTabs";
import TabContent from "./TabContent/TabContent";
import BestSeller from "./BestSeller/BestSeller";

const Home = () => {
  return (
    <>
      <div style={{ width: "100%" }}>
        <ImageSlider />
      </div>

      <div className="container pt-4">
        <NavTabs />
        <TabContent />
        <BestSeller />
      </div>
    </>
  );
};

export default Home;
