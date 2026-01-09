import { useState } from "react";

import UserInput from "./UserInput";
import ResultTable from "./ResultTable";

function App() {
  const [investment, setInvestment] = useState({
    initialInvestment: "",
    annualInvestment: "",
    expectedReturn: "",
    duration: "",
  });

  function handleChangeInvestment(key, value) {
    setInvestment((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  const isValid = investment.duration > 0;

  return (
    <>
      <UserInput
        investment={investment}
        onChangeInvestment={handleChangeInvestment}
      />

      {!isValid && (
        <p className="center">Please enter a duration greater than 0.</p>
      )}

      {isValid && <ResultTable investment={investment} />}
    </>
  );
}

export default App;
