"use client";

import dynamic from "next/dynamic";
import LoadingView from "@/components/views/LoadingView";

// Dynamically import the main logic, disabling SSR
const SalaryApp = dynamic(() => import("@/components/SalaryApp"), {
  ssr: false,
  loading: () => <LoadingView />,
});

export default function SalaryAppWrapper({
  dollarRate,
}: {
  dollarRate: number | null;
}) {
  return <SalaryApp dollarRate={dollarRate} />;
}
