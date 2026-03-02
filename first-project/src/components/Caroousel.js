import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

export default function CarouselTabs({props}) {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };
  
  const dateFunc = (date) => {
    let utcDate = new Date(date);
    return utcDate.toLocaleTimeString();
  }

  return (
    <div>
      <Carousel responsive={responsive}>
        {props.map((item) => (
          <div>
            <h6><span>Match Day - {item.season},</span>{item.comptetion=='Primera Division'?"LA LIGA":item.comptetion},  {item.area}</h6>
            <h6><span>{dateFunc(item.date)}</span><span style={{paddingLeft: '260px'}}>{(item.matchstatus).replace('_',' ')}</span></h6>
            <h6><img src={item.homecreast} height={35} width={35}/> {item.hometeam} <span style={{paddingLeft: '100px'}}>{item.score1.home}</span></h6>
            <h6><img src={item.awaycreast} height={35} width={35}/> {item.awayteam} <span style={{paddingLeft: '100px'}}>{item.score1.away}</span></h6>
            <h6><span>Live Scenario - {item.winner=='HOME_TEAM'?item.hometeam:""}{item.winner=='DRAW'?"Draw":""}{item.winner=='AWAY_TEAM'?item.awayteam:""}</span></h6>
          </div>
        ))}
      </Carousel>
    </div>
  );
}
{/* <span>{(item.stage).replace('_',' ')},</span> */}