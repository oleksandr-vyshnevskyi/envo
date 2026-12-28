import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "teachers" ADD COLUMN "page_photo_id" integer;
  ALTER TABLE "teachers" ADD CONSTRAINT "teachers_page_photo_id_media_id_fk" FOREIGN KEY ("page_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "teachers_page_photo_idx" ON "teachers" USING btree ("page_photo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "teachers" DROP CONSTRAINT "teachers_page_photo_id_media_id_fk";
  
  DROP INDEX "teachers_page_photo_idx";
  ALTER TABLE "teachers" DROP COLUMN "page_photo_id";`)
}
