CREATE TABLE "MailContact" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "displayName" TEXT,
    "source" TEXT NOT NULL DEFAULT 'manual',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "MailContact_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "MailContact_email_key" ON "MailContact"("email");
CREATE INDEX "MailContact_updatedAt_idx" ON "MailContact"("updatedAt");
