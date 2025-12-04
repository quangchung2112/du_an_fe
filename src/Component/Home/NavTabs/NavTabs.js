import React from "react";

const NavTabs = () => {
  const [activeIndex, setActiveIndex] = React.useState(0); // index tab active

  const tabs = ["Váy đầm", "Chân váy", "Thời Trang", "Phụ kiện"];
  return (
    <div className="border border-black border-1 rounded  overflow-hidden my-4">
      <ul className="list-group d-flex flex-row ">
        {tabs.map((tab, index) => (
          <li
            key={index}
            className={`list-group-item fw-bold `}
            style={{
              borderTop: "none",
              borderLeft: "none",
              borderRight: "none",
              borderRadius: "0",
              cursor: "pointer",
              color: index === activeIndex ? "#834453" : "#ababab",
            }}
            onClick={() => setActiveIndex(index)}
          >
            {tab}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavTabs;
