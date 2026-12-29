import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage" ADD COLUMN "effects_particles" boolean DEFAULT true;
  ALTER TABLE "homepage" ADD COLUMN "effects_custom_cursor" boolean DEFAULT true;
  ALTER TABLE "homepage" ADD COLUMN "effects_card_effects" boolean DEFAULT true;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage" DROP COLUMN "effects_particles";
  ALTER TABLE "homepage" DROP COLUMN "effects_custom_cursor";
  ALTER TABLE "homepage" DROP COLUMN "effects_card_effects";`)
}
