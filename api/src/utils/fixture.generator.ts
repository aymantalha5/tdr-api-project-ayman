export const generateFixtures = (teams: string[]) => {
  const matches = [];
  let round = 1;

  for (let i = 0; i < 19; i++) {
    for (let j = 0; j < 10; j++) {
      matches.push({
        home: teams[j],
        away: teams[19 - j],
        round,
      });
    }
    round++;
  }

  return matches;
};