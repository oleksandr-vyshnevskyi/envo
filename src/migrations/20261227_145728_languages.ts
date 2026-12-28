import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "reviews_locales" (
  	"language" "enum_reviews_language" NOT NULL,
  	"text" varchar NOT NULL,
  	"author" varchar NOT NULL,
  	"course" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "prices_rates" ADD COLUMN "amount_uah" numeric;
  ALTER TABLE "prices_rates" ADD COLUMN "amount_eur" numeric;
  ALTER TABLE "reviews_locales" ADD CONSTRAINT "reviews_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "reviews_locales_locale_parent_id_unique" ON "reviews_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "reviews_locales_parent_id_idx" ON "reviews_locales" USING btree ("_parent_id");
  ALTER TABLE "reviews" DROP COLUMN "language";
  ALTER TABLE "reviews" DROP COLUMN "text";
  ALTER TABLE "reviews" DROP COLUMN "author";
  ALTER TABLE "reviews" DROP COLUMN "course";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "reviews_locales" CASCADE;
  ALTER TABLE "reviews" ADD COLUMN "language" "enum_reviews_language" DEFAULT 'pl' NOT NULL;
  ALTER TABLE "reviews" ADD COLUMN "text" varchar NOT NULL;
  ALTER TABLE "reviews" ADD COLUMN "author" varchar NOT NULL;
  ALTER TABLE "reviews" ADD COLUMN "course" varchar;
  ALTER TABLE "prices_rates" DROP COLUMN "amount_uah";
  ALTER TABLE "prices_rates" DROP COLUMN "amount_eur";`)
}
