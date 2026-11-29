import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "partner_section_main_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"link" varchar NOT NULL,
  	"logo_id" integer NOT NULL
  );
  
  ALTER TABLE "partner_section_main_partners" ADD CONSTRAINT "partner_section_main_partners_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "partner_section_main_partners" ADD CONSTRAINT "partner_section_main_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."partner_section"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "partner_section_main_partners_order_idx" ON "partner_section_main_partners" USING btree ("_order");
  CREATE INDEX "partner_section_main_partners_parent_id_idx" ON "partner_section_main_partners" USING btree ("_parent_id");
  CREATE INDEX "partner_section_main_partners_logo_idx" ON "partner_section_main_partners" USING btree ("logo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "partner_section_main_partners" CASCADE;`)
}
