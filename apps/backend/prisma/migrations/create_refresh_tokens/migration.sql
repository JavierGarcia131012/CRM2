-- CreateRefreshTokenModel
-- Crear tabla para refresh tokens (con IF NOT EXISTS por seguridad)

DO $$
BEGIN
    -- Crear tabla si no existe
    CREATE TABLE IF NOT EXISTS "refresh_tokens" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "token" TEXT NOT NULL UNIQUE,
        "userId" TEXT NOT NULL,
        "expiresAt" TIMESTAMP(3) NOT NULL,
        "revokedAt" TIMESTAMP(3),
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    -- Crear índices si no existen
    CREATE INDEX IF NOT EXISTS "refresh_tokens_token_key" ON "refresh_tokens"("token");
    CREATE INDEX IF NOT EXISTS "refresh_tokens_userId_idx" ON "refresh_tokens"("userId");
    CREATE INDEX IF NOT EXISTS "refresh_tokens_expiresAt_idx" ON "refresh_tokens"("expiresAt");

    -- Agregar FK si no existe
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE constraint_name = 'refresh_tokens_userId_fkey'
    ) THEN
        ALTER TABLE "refresh_tokens" ADD CONSTRAINT "refresh_tokens_userId_fkey" 
            FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE CASCADE;
    END IF;
END $$;
