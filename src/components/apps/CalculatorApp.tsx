import React, { useState } from 'react';

interface CalculatorAppProps {
  onClose?: () => void;
}

export const CalculatorApp: React.FC<CalculatorAppProps> = () => {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clearAll = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const toggleSign = () => {
    const val = parseFloat(display);
    setDisplay(String(val * -1));
  };

  const inputPercent = () => {
    const val = parseFloat(display);
    setDisplay(String(val / 100));
  };

  const performOperation = (nextOp: string) => {
    const inputValue = parseFloat(display);

    if (prevValue === null) {
      setPrevValue(inputValue);
    } else if (operation) {
      const currentValue = prevValue || 0;
      let newValue = currentValue;

      switch (operation) {
        case '+':
          newValue = currentValue + inputValue;
          break;
        case '−':
          newValue = currentValue - inputValue;
          break;
        case '×':
          newValue = currentValue * inputValue;
          break;
        case '÷':
          newValue = inputValue !== 0 ? currentValue / inputValue : 0;
          break;
        default:
          break;
      }

      setPrevValue(newValue);
      setDisplay(String(Number(newValue.toFixed(6))));
    }

    setWaitingForOperand(true);
    setOperation(nextOp === '=' ? null : nextOp);
  };

  return (
    <div className="absolute inset-0 z-40 bg-black flex flex-col justify-end p-5 pb-10 text-white select-none">
      {/* Number Display */}
      <div className="text-right px-3 pb-4">
        <span className="text-6xl font-light tracking-tight tabular-nums break-all leading-none text-white">
          {display}
        </span>
      </div>

      {/* Calculator Buttons Grid */}
      <div className="grid grid-cols-4 gap-3.5">
        {/* Row 1 */}
        <button
          onClick={clearAll}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-400 text-black font-medium text-2xl flex items-center justify-center active:bg-neutral-300 transition-colors"
        >
          {display !== '0' ? 'C' : 'AC'}
        </button>
        <button
          onClick={toggleSign}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-400 text-black font-medium text-2xl flex items-center justify-center active:bg-neutral-300 transition-colors"
        >
          ±
        </button>
        <button
          onClick={inputPercent}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-400 text-black font-medium text-2xl flex items-center justify-center active:bg-neutral-300 transition-colors"
        >
          %
        </button>
        <button
          onClick={() => performOperation('÷')}
          className={`h-16 w-16 mx-auto rounded-full font-medium text-3xl flex items-center justify-center transition-colors ${
            operation === '÷' ? 'bg-white text-amber-500' : 'bg-amber-500 text-white active:bg-amber-400'
          }`}
        >
          ÷
        </button>

        {/* Row 2 */}
        <button
          onClick={() => inputDigit('7')}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-800 text-white font-medium text-2xl flex items-center justify-center active:bg-neutral-700 transition-colors"
        >
          7
        </button>
        <button
          onClick={() => inputDigit('8')}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-800 text-white font-medium text-2xl flex items-center justify-center active:bg-neutral-700 transition-colors"
        >
          8
        </button>
        <button
          onClick={() => inputDigit('9')}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-800 text-white font-medium text-2xl flex items-center justify-center active:bg-neutral-700 transition-colors"
        >
          9
        </button>
        <button
          onClick={() => performOperation('×')}
          className={`h-16 w-16 mx-auto rounded-full font-medium text-3xl flex items-center justify-center transition-colors ${
            operation === '×' ? 'bg-white text-amber-500' : 'bg-amber-500 text-white active:bg-amber-400'
          }`}
        >
          ×
        </button>

        {/* Row 3 */}
        <button
          onClick={() => inputDigit('4')}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-800 text-white font-medium text-2xl flex items-center justify-center active:bg-neutral-700 transition-colors"
        >
          4
        </button>
        <button
          onClick={() => inputDigit('5')}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-800 text-white font-medium text-2xl flex items-center justify-center active:bg-neutral-700 transition-colors"
        >
          5
        </button>
        <button
          onClick={() => inputDigit('6')}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-800 text-white font-medium text-2xl flex items-center justify-center active:bg-neutral-700 transition-colors"
        >
          6
        </button>
        <button
          onClick={() => performOperation('−')}
          className={`h-16 w-16 mx-auto rounded-full font-medium text-3xl flex items-center justify-center transition-colors ${
            operation === '−' ? 'bg-white text-amber-500' : 'bg-amber-500 text-white active:bg-amber-400'
          }`}
        >
          −
        </button>

        {/* Row 4 */}
        <button
          onClick={() => inputDigit('1')}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-800 text-white font-medium text-2xl flex items-center justify-center active:bg-neutral-700 transition-colors"
        >
          1
        </button>
        <button
          onClick={() => inputDigit('2')}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-800 text-white font-medium text-2xl flex items-center justify-center active:bg-neutral-700 transition-colors"
        >
          2
        </button>
        <button
          onClick={() => inputDigit('3')}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-800 text-white font-medium text-2xl flex items-center justify-center active:bg-neutral-700 transition-colors"
        >
          3
        </button>
        <button
          onClick={() => performOperation('+')}
          className={`h-16 w-16 mx-auto rounded-full font-medium text-3xl flex items-center justify-center transition-colors ${
            operation === '+' ? 'bg-white text-amber-500' : 'bg-amber-500 text-white active:bg-amber-400'
          }`}
        >
          +
        </button>

        {/* Row 5 (0 spans 2 columns) */}
        <button
          onClick={() => inputDigit('0')}
          className="col-span-2 h-16 rounded-full bg-neutral-800 text-white font-medium text-2xl pl-7 flex items-center justify-start active:bg-neutral-700 transition-colors"
        >
          0
        </button>
        <button
          onClick={inputDecimal}
          className="h-16 w-16 mx-auto rounded-full bg-neutral-800 text-white font-medium text-2xl flex items-center justify-center active:bg-neutral-700 transition-colors"
        >
          .
        </button>
        <button
          onClick={() => performOperation('=')}
          className="h-16 w-16 mx-auto rounded-full bg-amber-500 text-white font-medium text-3xl flex items-center justify-center active:bg-amber-400 transition-colors"
        >
          =
        </button>
      </div>
    </div>
  );
};
