CREATE TABLE "ProgramFeedback" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "programId" TEXT NOT NULL,
  "relevance" INTEGER NOT NULL,
  "useful" TEXT NOT NULL,
  "note" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ProgramFeedback_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "ProgramFeedback_programId_createdAt_idx" ON "ProgramFeedback"("programId", "createdAt");
CREATE INDEX "ProgramFeedback_userId_createdAt_idx" ON "ProgramFeedback"("userId", "createdAt");
ALTER TABLE "ProgramFeedback" ADD CONSTRAINT "ProgramFeedback_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
