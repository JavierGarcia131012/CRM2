-- AddSoftDeleteColumns
-- Agregar columnas deletedAt para soft delete en User, Lead y Sale

ALTER TABLE "users" ADD COLUMN "deletedAt" TIMESTAMP(3);
CREATE INDEX "users_deletedAt_idx" ON "users"("deletedAt");

ALTER TABLE "leads" ADD COLUMN "deletedAt" TIMESTAMP(3);
CREATE INDEX "leads_deletedAt_idx" ON "leads"("deletedAt");

ALTER TABLE "sales" ADD COLUMN "deletedAt" TIMESTAMP(3);
CREATE INDEX "sales_deletedAt_idx" ON "sales"("deletedAt");
