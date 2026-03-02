import React, { useEffect } from "react";
import Layout from "../components/Layout";
import { Featured } from "../constants/TabConstant";
import Tabs from "../components/Tabs";

export default function Cricketpage() {
  const cricketData = [
    { label: "Featured", data: Featured },
    { label: "AFG VS PAK", data: [] },
  ];

  useEffect(() => {
    fetchapi()
  },[]) 

    const fetchapi = async () => {
      
        const response1 = await fetch(
          `http://localhost:8000/v1/matches/recent`
        );
        const recentdata = await response1.json();
        console.log(recentdata)

        const response2 = await fetch(
          `http://localhost:8000/v1/matches/live`
        );
        const livedata = await response2.json();
        console.log(livedata.data.matches)
    }

const cricketArray = cricketArray.map((value) => ({ label: value, recentdata: []}));
recentdata.matches.map((item, i) => {
  let recentdata1 = {
      title: item.title,
      teams: item.teams,
      overview: item.overview,
      date: item.timeAndPlace.date,
      place: item.timeAndPlace.place
  };
  let index = cricketArray.findIndex(
    (item) => item.label
  );

  let currentcricket = cricketArray[index];
  currentcricket.recentdata.push(recentdata1);
  console.log()
  return null;
});


  return (
    <Layout>
       <Tabs tabs={cricketData} />
      <section class="page-info-divider">
        <div class="divider-left"></div>
        <div class="divider-heading-container">
          <h1 class="divider-heading">CRICKET</h1>
        </div>
        <div class="divider-right"></div>
      </section>
      Cricketpage{" "}
    </Layout>
  );
}
