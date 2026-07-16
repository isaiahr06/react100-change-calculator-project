import { useState } from 'react'
import './App.css'

function Denomination({name, amount}){
    return (
      <div className="card">
        <h2>{name}</h2>
        <p>{amount}</p>
      </div>
    )

function App() {
  const [amountDue, setAmountDue] = useState("");
  const [amountReceived, setAmountReceived] = useState("");
  const [result, setResult] = useState("");
  const [twenties, setTwenties] = useState(0);
  const [tens, setTens] = useState(0);
  const [fives, setFives] = useState(0);
  const [ones, setOnes] = useState(0);
  const [quarters, setQuarters] = useState(0);
  const [dimes, setDimes] = useState(0);
  const [nickels, setNickels] = useState(0);
  const [pennies, setPennies] = useState(0);

  function calculate(){
    const due = Number(amountDue);
    const received = Number(amountReceived)
    let change = Math.round((received - due) * 100)
    let calculatedTwenties = Math.floor(change / 2000 );
    change = change % 2000;
    let calculatedTens = Math.floor(change / 1000);
    change = change % 1000;
    let calculatedFives = Math.floor(change / 500);
    change = change % 500;
    let calculatedOnes = Math.floor(change / 100);
    change = change % 100;
    let calculatedQuarters = Math.floor(change / 25);
    change = change % 25;
    let calculatedDimes = Math.floor(change / 10);
    change = change % 10;
    let calculatedNickels = Math.floor(change / 5);
    change = change % 5;
    let calculatedPennies = Math.floor(change / 1);

    setTwenties(calculatedTwenties);
    setTens(calculatedTens);
    setFives(calculatedFives);
    setOnes(calculatedOnes);
    setQuarters(calculatedQuarters);
    setDimes(calculatedDimes);
    setNickels(calculatedNickels);
    setPennies(calculatedPennies);

    setResult(`Total change due is $${(received - due).toFixed(2)}`);
  }

  }
 
  return (
    <>
      <h1>Change Calculator</h1>

      <label>How much is due?</label>
      <input 
        data-testid="amountDue"
        value={amountDue}
        onChange={(e) => setAmountDue(e.target.value)}
      />

      <label>How much is received?</label>
      <input 
        data-testid="amountReceived"
        value={amountReceived}
        onChange={(e) => setAmountReceived(e.target.value)}
      />

      <button data-testid="calculate" onClick={calculate}>Calculate</button>

      <h2>{result}</h2>

      <Denomination name="Twenties" amount={twenties} />
      <Denomination name="Tens" amount={tens} />
      <Denomination name="Fives" amount={fives} />
      <Denomination name="Ones" amount={ones} />
      <Denomination name="Quarters" amount={quarters} />
      <Denomination name="Dimes" amount={dimes} />
      <Denomination name="Nickels" amount={nickels} />
      <Denomination name="Pennies" amount={pennies} />
      
    </>
  )
}

export default App
