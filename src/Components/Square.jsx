import React, { useState, useEffect } from "react";

const Square = ({ value, squareHandler }) => {
  return (
    <div>
      <button
        onClick={squareHandler}
        className={
          value === 'X'
            ? `square text-blue-600 font-bold text-xl`
            : `square text-red-600 font-bold text-xl`
        }
      >
        {value}
      </button>
    </div>
  );
};

export default Square;
