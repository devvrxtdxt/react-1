import React, { useState } from "react";
import Tab from "./Tab";
import CarouselTabs from "./Caroousel";
// import { Featured, INDvsSL, TNPL20, WIvsAUS, TheHundredM2024, VitalityBlast } from "../constants/TabConstant";

const Tabs = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(1);
  const data = tabs[activeTab] || {};

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  return (
    <div className="tabs-container">
      <div className="tabs">
      {tabs.map((tab, index) => (
          <Tab
            key={index}
            label={tab.labeltext}
            logo={tab.labellogo}
            onClick={() => handleTabClick(index)}
            isActive={index === activeTab}
          />
        ))}
      </div>
      <div className="tab-content">
       {(Object.values(data).length > 0) &&
        <CarouselTabs props={data?.data} />
       }
      </div>
    </div>
  );
};

export default Tabs;
