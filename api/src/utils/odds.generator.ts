export const generateOdds = () => {
  const r = () => +(1 + Math.random() * 3.5).toFixed(2);

  return {
    homeWin: r(),
    draw: r(),
    awayWin: r(),
  };
};