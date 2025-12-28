// app/page.tsx
import { getDollarRate } from "@/lib/navasan";
import SalaryAppWrapper from "@/components/SalaryAppWrapper";

export default async function Home() {
  const dollarRate = await getDollarRate();

  return (
    <main className="min-h-screen bg-white">
      <SalaryAppWrapper dollarRate={dollarRate} />
    </main>
  );
}
