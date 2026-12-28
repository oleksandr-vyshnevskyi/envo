import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_prices_kind" ADD VALUE 'exams' BEFORE 'nmt';
  CREATE TABLE "teachers_certificates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "settings_packages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"lessons" numeric NOT NULL,
  	"free_lessons" numeric,
  	"amount_uah" numeric NOT NULL,
  	"amount" numeric NOT NULL,
  	"amount_usd" numeric,
  	"amount_eur" numeric,
  	"first_only" boolean,
  	"before_amount_uah" numeric,
  	"before_amount" numeric,
  	"before_amount_usd" numeric,
  	"before_amount_eur" numeric
  );
  
  ALTER TABLE "prices_rates" ALTER COLUMN "amount_uah" SET NOT NULL;
  ALTER TABLE "teachers" ADD COLUMN "offline_minutes" numeric;
  ALTER TABLE "teachers" ADD COLUMN "offline_amount_uah" numeric;
  ALTER TABLE "teachers" ADD COLUMN "offline_amount" numeric;
  ALTER TABLE "teachers" ADD COLUMN "offline_amount_usd" numeric;
  ALTER TABLE "teachers" ADD COLUMN "offline_amount_eur" numeric;
  ALTER TABLE "teachers_locales" ADD COLUMN "offline_title" varchar;
  ALTER TABLE "prices_rates" ADD COLUMN "amount_usd" numeric;
  ALTER TABLE "teachers_certificates" ADD CONSTRAINT "teachers_certificates_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "teachers_certificates" ADD CONSTRAINT "teachers_certificates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."teachers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_packages" ADD CONSTRAINT "settings_packages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "teachers_certificates_order_idx" ON "teachers_certificates" USING btree ("_order");
  CREATE INDEX "teachers_certificates_parent_id_idx" ON "teachers_certificates" USING btree ("_parent_id");
  CREATE INDEX "teachers_certificates_image_idx" ON "teachers_certificates" USING btree ("image_id");
  CREATE INDEX "settings_packages_order_idx" ON "settings_packages" USING btree ("_order");
  CREATE INDEX "settings_packages_parent_id_idx" ON "settings_packages" USING btree ("_parent_id");
  ALTER TABLE "settings" DROP COLUMN "package_discount";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "teachers_certificates" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_packages" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "teachers_certificates" CASCADE;
  DROP TABLE "settings_packages" CASCADE;
  ALTER TABLE "prices" ALTER COLUMN "kind" SET DATA TYPE text;
  DROP TYPE "public"."enum_prices_kind";
  CREATE TYPE "public"."enum_prices_kind" AS ENUM('individual', 'pair', 'group', 'club', 'special', 'nmt');
  ALTER TABLE "prices" ALTER COLUMN "kind" SET DATA TYPE "public"."enum_prices_kind" USING "kind"::"public"."enum_prices_kind";
  ALTER TABLE "prices_rates" ALTER COLUMN "amount_uah" DROP NOT NULL;
  ALTER TABLE "settings" ADD COLUMN "package_discount" numeric;
  ALTER TABLE "teachers" DROP COLUMN "offline_minutes";
  ALTER TABLE "teachers" DROP COLUMN "offline_amount_uah";
  ALTER TABLE "teachers" DROP COLUMN "offline_amount";
  ALTER TABLE "teachers" DROP COLUMN "offline_amount_usd";
  ALTER TABLE "teachers" DROP COLUMN "offline_amount_eur";
  ALTER TABLE "teachers_locales" DROP COLUMN "offline_title";
  ALTER TABLE "prices_rates" DROP COLUMN "amount_usd";`)
}
