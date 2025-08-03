import { useEffect, useRef, useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/hooks';

import { Action, INTERVAL, TOTAL_DURATION } from '@/constants';

import { fetchMatches } from '@/store/actions/matches';

import type { Match } from '@/types';

import { getRandomTeamId, updateScoreByTeamId } from '@/utils/match-utils';

import RootLayout from '@/layouts/RootLayout';

import Button from '@/ui/Button';
import Card from '@/ui/Card';
import EmptyPlaceholder from '@/ui/EmptyPlaceholder';
import ErrorPlaceholder from '@/ui/ErrorPlaceholder';
import List from '@/ui/List';
import ListItem from '@/ui/ListItem';
import Loader from '@/ui/Loader';

import MatchItem from '@/components/MatchItem';

function App() {
  const { data: originalMatches, loading, error } = useAppSelector(state => state.matches);
  const dispatch = useAppDispatch();

  const [matches, setMatches] = useState<Match[]>([]);
  const [status, setStatus] = useState<Action>(Action.start);

  const total = matches.reduce((total, match) => total + match.scoreTeamOne + match.scoreTeamTwo, 0);

  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    dispatch(fetchMatches());

    return () => {
      clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    setMatches(originalMatches);
  }, [originalMatches]);

  const startInterval = () => {
    timerRef.current = window.setInterval(() => {
      setMatches(prev => {
        const id = getRandomTeamId(prev);

        return updateScoreByTeamId(prev, id);
      });
    }, INTERVAL);
  };

  const stopInterval = () => {
    clearInterval(timerRef.current);
  };

  const finish = () => {
    stopInterval();
    setStatus(Action.restart);
  };

  const start = () => {
    setStatus(Action.finish);
    startInterval();
    setTimeout(finish, TOTAL_DURATION);
  };

  const restart = () => {
    setMatches(originalMatches);
    start();
  };

  const handleClick = (status: Action) => {
    switch (status) {
      case Action.start:
        start();
        break;
      case Action.restart:
        restart();
        break;
      default:
        finish();
    }
  };

  const isEmpty = !loading && !error && !matches?.length;
  const hasMatches = !loading && matches?.length > 0;

  return (
    <RootLayout>
      <Card>
        <div className="flex justify-center">
          <Button disabled={loading || !!error || isEmpty} handleClick={() => handleClick(status)}>
            {status}
          </Button>
        </div>
        <List>
          {loading && <Loader />}

          {hasMatches &&
            matches.map(match => (
              <ListItem key={match.id} data-testid="match-item">
                <MatchItem match={match} />
              </ListItem>
            ))}

          {isEmpty && <EmptyPlaceholder data-testid="empty-placeholder" />}

          {error && <ErrorPlaceholder error={error} data-testid="error-placeholder" />}
        </List>
        <div className="flex justify-end">
          <p className="text-sm" data-testid="total-goals">
            Total goals: {total}
          </p>
        </div>
      </Card>
    </RootLayout>
  );
}

export default App;
