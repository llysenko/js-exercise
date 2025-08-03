export const TOTAL_DURATION = 90000;
export const INTERVAL = 10000;
export const Action = {
  start: 'Start',
  restart: 'Restart',
  finish: 'Finish'
} as const;

export type Action = (typeof Action)[keyof typeof Action];
