"use client";
import React from "react";
import ChartArea from "./ChartArea";
import ChartSVG from "./ChartSVG";
import RecentTransactions from "./RecentTransactions";
import SelectedPointInfo from "./SelectedPointInfo";
import TimeframeSelector from "./TimeframeSelector";
import TokenDetails from "./TokenDetails";
import TransactionFeed from "./TransactionFeed";
import TransactionFilter from "./TransactionFilter";
import TransactionHeader from "./TransactionHeader";
import TransactionItem from "./TransactionItem";
import TransactionStats from "./TransactionStats";

export default function LiveCryptospaceTracker() {
  return (
    <section className="live-cryptospace-tracker">
      <TransactionHeader />
      <TimeframeSelector />
      <ChartArea />
      <ChartSVG />
      <SelectedPointInfo />
      <TransactionStats />
      <TransactionFilter />
      <TransactionFeed />
      <RecentTransactions />
      <TransactionItem />
      <TokenDetails />
    </section>
  );
}
