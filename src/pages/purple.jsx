import { useEffect, useState } from "react";
import "../App.css";
import "../App.jsx";
import "../index.css";
import { useNavigate } from "react-router";

export default function Purple() {
  const [numbers, setNumbers] = useState("0");
  const [current, setCurrent] = useState("0");
  const [operation, setOperation] = useState(null);

  function handleKeys(x) {
    const combined = numbers === "0" ? String(x) : `${numbers}${x}`;
    setNumbers(combined);
  }

  function handleReset() {
    setNumbers("0");
    setCurrent("0");
    setOperation(null);
  }

  function handleDelete(x) {
    if (x === "DEL") {
      setNumbers((prev) =>
        prev === "0" || prev.length <= 1 ? "0" : prev.slice(0, -1),
      );
    } else {
      setNumbers((prev) => (prev === "0" ? x : prev + x));
    }
  }

  function handleOp(x) {
    setOperation(x);
    setCurrent(numbers);
    setNumbers("0");
  }

  function mathOperation() {
    if (!operation) return;

    const prev = Number(current);
    const newValue = Number(numbers);

    let result = 0;
    switch (operation) {
      case "+":
        result = prev + newValue;
        break;
      case "-":
        result = prev - newValue;
        break;
      case "/":
        result = newValue !== 0 ? prev / newValue : "Error";
        break;
      case "x":
        result = prev * newValue;
        break;
    }
    setNumbers(String(result));
    setCurrent("0");
    setOperation(null);
  }

  useEffect(() => {
    console.log(numbers);
  }, [numbers, current, operation]);

  const navigate = useNavigate();

  const handleToggle = () => {
    navigate("/");
  };

  return (
    <>
      <div className="bg-(--Purple-950-main-bg) min-h-screen flex flex-col justify-center items-center font-spartan">
        <div className="flex w-xs h-auto justify-between items-center mb-2">
          <h2 className="font-[1000] text-xl text-(--Yellow-text-300)">calc</h2>
          <div className="flex items-center">
            <h3 className="text-xs font-bold mr-5 text-(--Yellow-text-300)">
              THEME
            </h3>
            <div className="w-full h-13 flex flex-col items-center">
              <ul className="flex justify-between text-(--Yellow-text-300) text-xs tracking-widest gap-3 px-1 font-bold">
                <li>1</li>
                <li>2</li>
                <li>3</li>
              </ul>
              <button
                onClick={handleToggle}
                className="w-12 h-4 rounded-[10px] bg-(--Purple-900-toggle-keypad-screen-bg) p-[2px] cursor-pointer flex justify-end"
              >
                <div className="w-2.5 h-2.5 bg-(--Cyan-500-key-bg-toggle) rounded-full"></div>
              </button>
            </div>
          </div>
        </div>

        <div className="flex bg-(--Purple-900-toggle-keypad-screen-bg) w-xs h-24 rounded-[8px] mb-4 items-center justify-end px-4">
          <h1 className="font-bold text-4xl text-(--Yellow-text-300) tracking-wide">
            {isNaN(Number(numbers))
              ? numbers
              : Number(numbers).toLocaleString()}
          </h1>
        </div>

        <div className="w-xs h-auto grid grid-cols-4 border gap-4 rounded-[8px] bg-(--Purple-900-toggle-keypad-screen-bg) p-4">
          <button
            onClick={() => handleKeys("7")}
            className="flex items-center shadow-[var(--Purple-750-key-shadow)]/50 justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] text-(--Yellow-text-300) bg-(--Purple-850-key-bg)  h-[35px] rounded-[5px]">
              7
            </span>
          </button>
          <button
            onClick={() => handleKeys("8")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] text-(--Yellow-text-300) bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] h-[35px] rounded-[5px]">
              8
            </span>
          </button>
          <button
            onClick={() => handleKeys("9")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] text-(--Yellow-text-300) bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] h-[35px] rounded-[5px]">
              9
            </span>
          </button>
          <button
            onClick={() => handleDelete("DEL")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-800-key-bg) shadow-[var(--Purple-400-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              DEL
            </span>
          </button>
          <button
            onClick={() => handleKeys("4")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              4
            </span>
          </button>
          <button
            onClick={() => handleKeys("5")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              5
            </span>
          </button>
          <button
            onClick={() => handleKeys("6")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              6
            </span>
          </button>
          <button
            onClick={() => handleOp("+")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              +
            </span>
          </button>
          <button
            onClick={() => handleKeys("1")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              1
            </span>
          </button>
          <button
            onClick={() => handleKeys("2")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              2
            </span>
          </button>
          <button
            onClick={() => handleKeys("3")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              3
            </span>
          </button>
          <button
            onClick={() => handleOp("-")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              -
            </span>
          </button>
          <button
            onClick={() => handleKeys(".")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              .
            </span>
          </button>
          <button
            onClick={() => handleKeys("0")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              0
            </span>
          </button>
          <button
            onClick={() => handleOp("/")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              /
            </span>
          </button>
          <button
            onClick={() => handleOp("x")}
            className="flex items-center justify-center text-lg font-[900] cursor-pointer"
          >
            <span className="w-[60px] bg-(--Purple-850-key-bg) shadow-[var(--Purple-750-key-shadow)] text-(--Yellow-text-300) h-[35px] rounded-[5px]">
              x
            </span>
          </button>
          <button
            onClick={() => handleReset(numbers)}
            className="flex items-center justify-center text-lg font-[900] col-span-2 cursor-pointer"
          >
            <span className="w-[150px] text-(--Yellow-text-300) bg-(--Purple-800-key-bg) shadow-[var(--Purple-400-key-shadow)] h-[35px] rounded-[5px]">
              RESET
            </span>
          </button>
          <button
            onClick={() => mathOperation()}
            className="flex items-center justify-center text-lg font-[900] col-span-2 cursor-pointer"
          >
            <span className="w-[150px] text-(--Blue-text-950) bg-(--Cyan-500-key-bg-toggle) shadow-[var(--Cyan-400-key-shadow)] h-[35px] rounded-[5px]">
              =
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
