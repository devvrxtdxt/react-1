import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { Featured, FRAvsSPAIN, RMAvsATL } from "../constants/TabConstant";
import Tabs from "../components/Tabs";

export default function Footballpage() {
  const [response, setResponse] = useState([]);

  useEffect(() => {
    const fetchFootballData = async () => {
      try {
        const response = await fetch(
          `https://cors-anywhere.herokuapp.com/https://api.football-data.org/v4/matches`,
          {
            headers: { "X-Auth-Token": "f1414762df9a4392bac62c6648aeda74" },
          }
        );
        const data = await response.json();
        const competition = data.resultSet.competitions;
        const competitionsArray = competition.split(",")
        const competitionsArray1 = competitionsArray.map((value) => ({ label: value, data: [] }));
        data.matches.map((item, i) => {
          let code = item.competition.code;
          let img = item.competition.emblem
          let data1 = {
            stage: item.stage,
            comptetion: item.competition.name,
            area: item.area.name,
            date: item.utcDate,
            season: item.season.currentMatchday,
            homecreast: item.homeTeam.crest,
            hometeam: item.homeTeam.name,
            awayteam: item.awayTeam.name,
            awaycreast: item.awayTeam.crest,
            matchstatus: item.status,
            score2: item.score.halfTime,
            score1: item.score.fullTime,
            winner: item.score.winner,
          };
          
          let index = competitionsArray1.findIndex(
            (item) => item.label === code
          );
          let currentCompetition = competitionsArray1[index];
          currentCompetition.data.push(data1);
          currentCompetition.labeltext = data1.comptetion
          currentCompetition.labellogo = img
          console.log(data);
          return null;
        });
        setResponse([
          { label: "Featured",labeltext: "Featured", data: Featured },
          ...competitionsArray1,
        ]);
      } catch (error) {
        console.error(error);
      }
    };

    fetchFootballData();
  }, []);

  return (
    <Layout>
      <Tabs tabs={response} />

      <section class="page-info-divider">
        <div class="divider-left"></div>
        <div class="divider-heading-container">
          <h1 class="divider-heading">FOOTBALL</h1>
        </div>
        <div class="divider-right"></div>
      </section>
      <div>
        
      </div>
      {/* <footballDataa></footballDataa> */}
    </Layout>
        
  );
}
