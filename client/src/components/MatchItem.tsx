import type { Match } from '@/types';

type Props = {
  match: Match;
};

function MatchItem({ match }: Props) {
  return (
    <div className="flex items-center justify-between gap-12">
      <p>
        {match?.teamOne?.name} vs {match?.teamTwo?.name}
      </p>
      <p data-testid="match-item-score">
        {match?.scoreTeamOne} : {match?.scoreTeamTwo}
      </p>
    </div>
  );
}

export default MatchItem;
