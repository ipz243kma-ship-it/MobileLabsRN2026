import React, { createContext, useContext, useState } from 'react';

const GameContext = createContext();

export function GameProvider({ children }) {
  const [score, setScore] = useState(0);
  const [tapCount, setTapCount] = useState(0);
  const [doubleTapCount, setDoubleTapCount] = useState(0);
  const [longPressed, setLongPressed] = useState(false);
  const [dragged, setDragged] = useState(false);
  const [swipedRight, setSwipedRight] = useState(false);
  const [swipedLeft, setSwipedLeft] = useState(false);
  const [pinched, setPinched] = useState(false);
  const [darkTheme, setDarkTheme] = useState(false);

  const addScore = (points) => {
    setScore(prev => prev + points);
  };

  return (
    <GameContext.Provider
      value={{
        score,
        setScore,
        tapCount,
        setTapCount,
        doubleTapCount,
        setDoubleTapCount,
        longPressed,
        setLongPressed,
        dragged,
        setDragged,
        swipedRight,
        setSwipedRight,
        swipedLeft,
        setSwipedLeft,
        pinched,
        setPinched,
        darkTheme,
        setDarkTheme,
        addScore,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}