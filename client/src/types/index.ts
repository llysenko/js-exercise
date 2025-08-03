export type Team = {
  id: number;
  name: string;
};

export type Match = {
  id: number;
  teamOne: Team;
  teamTwo: Team;
  scoreTeamOne: number;
  scoreTeamTwo: number;
};
