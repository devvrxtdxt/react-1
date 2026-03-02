import React from "react";
import Layout from "../components/Layout";
import Tabs from "../components/Tabs";

export default function Nbapage() {
  const nbaData = [
    { label: "Featured", data: [] },
    { label: "RMA vs ATL", data: [] },
    { label: "FRA vs SPAIN", data: [] },
    { label: "hdsdug svvssjdxh", data: [] },
    { label: "INT vs TOT", data: [] },
    { label: "sjnkjcjewj", data: [] },
    { label: "uiuu vs heheh", data: [] },
    { label: "hou vs hoi", data: [] },
  ];
  return (
    <Layout>
       <Tabs tabs={nbaData} />

      <section class="page-info-divider">
        <div class="divider-left"></div>
        <div class="divider-heading-container">
          <h1 class="divider-heading">ESPORTS</h1>
        </div>
        <div class="divider-right"></div>
      </section>{" "}
      Esports{" "}
    </Layout>
  );
}
