import * as migration_20261223_050223_initial from './20261223_050223_initial';

export const migrations = [
  {
    up: migration_20261223_050223_initial.up,
    down: migration_20261223_050223_initial.down,
    name: '20261223_050223_initial'
  },
];
