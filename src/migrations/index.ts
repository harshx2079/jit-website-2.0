import * as migration_20261223_050223_initial from './20261223_050223_initial';
import * as migration_20261223_092041_blob_storage_fields from './20261223_092041_blob_storage_fields';
import * as migration_20261229_053503_effects_toggles from './20261229_053503_effects_toggles';

export const migrations = [
  {
    up: migration_20261223_050223_initial.up,
    down: migration_20261223_050223_initial.down,
    name: '20261223_050223_initial',
  },
  {
    up: migration_20261223_092041_blob_storage_fields.up,
    down: migration_20261223_092041_blob_storage_fields.down,
    name: '20261223_092041_blob_storage_fields',
  },
  {
    up: migration_20261229_053503_effects_toggles.up,
    down: migration_20261229_053503_effects_toggles.down,
    name: '20261229_053503_effects_toggles'
  },
];
