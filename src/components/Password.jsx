import React, { useEffect, useState } from "react";
import { LuEye, LuEyeClosed } from "react-icons/lu";
//
const Password = () => {
  const [show, setShow] = useState(false);
  const [disable, setDisable] = useState(false);
  const [value, setValue] = useState("");
  const [criteriaObj, setCriteriaObj] = useState({
    length: false,
    upper: false,
    lower: false,
    digit: false,
    special: false,
  });
  function checkLength(value) {
    return value.length >= 8;
  }
  function checkUpper(value) {
    for (let i = 0; i < value.length; i++) {
      const char = value[i];
      if (char >= "A" && char <= "Z") {
        return true;
      }
    }
    return false;
  }
  function checkLower(value) {
    for (let i = 0; i < value.length; i++) {
      const char = value[i];
      if (char >= "a" && char <= "z") {
        return true;
      }
    }
    return false;
  }
  function checkDigit(value) {
    for (let i = 0; i < value.length; i++) {
      const char = value[i];
      if (char >= "0" && char <= "9") {
        return true;
      }
    }
    return false;
  }
  function checkSpecial(value) {
    let alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let num = "0123456789";
    for (let i = 0; i < value.length; i++) {
      const char = value[i];
      if (!alpha.includes(char) && !num.includes(char)) {
        return true;
      }
    }
    return false;
  }
  function handleInput(e) {
    setValue(e.target.value);
  }
  useEffect(() => {
    const updatedCriteria = {
      length: checkLength(value),
      upper: checkUpper(value),
      lower: checkLower(value),
      digit: checkDigit(value),
      special: checkSpecial(value),
    };
    setCriteriaObj(updatedCriteria);

    const allMet = !Object.values(updatedCriteria).every(Boolean);
    setDisable(!allMet);
  }, [value]);

  return (
    <form className="flex flex-col gap-4 justify-center items-center min-h-screen">
      <div>
        <h1 className="font-bold text-xl">Create Password</h1>
        <p>Enter a secure password</p>
      </div>
      <div className="flex items-center border border-gray-300 rounded-md p-2">
        <input
          value={value}
          onChange={handleInput}
          className="outline-0"
          type={show ? "text" : "password"}
          placeholder="Enter your password"
        />
        <button
          onClick={() => setShow(!show)}
          type="button"
          className="cursor-pointer"
        >
          {show ? (
            <LuEye className="" size={20} />
          ) : (
            <LuEyeClosed className="" size={20} />
          )}
        </button>
      </div>
      <div className="flex flex-col items-start gap-2">
        <h1>Password requirment</h1>
        <div className="text-gray-600 flex gap-2 ">
          <input
            onChange={() => null}
            checked={criteriaObj.length}
            type="radio"
            name=""
          />
          <span className="">At least 8 characters</span>
        </div>
        <div className="text-gray-600 flex gap-2 ">
          <input
            onChange={() => null}
            checked={criteriaObj.upper}
            type="radio"
            name=""
          />
          <span className="">Contains Upper case letter</span>
        </div>
        <div className="text-gray-600 flex gap-2 ">
          <input
            onChange={() => null}
            checked={criteriaObj.lower}
            type="radio"
            name=""
          />
          <span className="">Contains Lowercase letter</span>
        </div>
        <div className="text-gray-600 flex gap-2 ">
          <input
            onChange={() => null}
            checked={criteriaObj.digit}
            type="radio"
            name=""
          />
          <span className="">Contains a digit</span>
        </div>
        <div className="text-gray-600 flex gap-2 ">
          <input
            onChange={() => null}
            checked={criteriaObj.special}
            type="radio"
            name=""
          />
          <span className="">Contains a special character</span>
        </div>
      </div>
      <div>
        <button
          disabled={disable}
          className={`${
            disable ? "bg-blue-400" : "bg-gray-400"
          } rounded-md p-3 `}
        >
          Sumbit
        </button>
      </div>
    </form>
  );
};

export default Password;
