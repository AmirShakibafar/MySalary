// components/SalaryApp.tsx
"use client";

import { useState } from "react";
import InputView from "./views/InputView";
import ResultView from "./views/ResultView";

export default function SalaryApp({
  dollarRate,
}: {
  dollarRate: number | null;
}) {
  const [savedSalary, setSavedSalary] = useState<number | null>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("user_salary");
      return stored ? Number(stored) : null;
    }
    return null;
  });

  const handleSave = (inputVal: string) => {
    localStorage.setItem("user_salary", inputVal);
    setSavedSalary(Number(inputVal));
  };

  const handleReset = () => {
    localStorage.removeItem("user_salary");
    setSavedSalary(null);
  };

  if (savedSalary) {
    return (
      <ResultView
        salaryToman={savedSalary}
        dollarRate={dollarRate}
        onReset={handleReset}
      />
    );
  }

  return <InputView onSave={handleSave} />;
}
