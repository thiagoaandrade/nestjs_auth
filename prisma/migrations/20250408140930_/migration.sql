/*
  Warnings:

  - A unique constraint covering the columns `[token]` on the table `EmailConfirmationToken` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "EmailConfirmationToken_token_key" ON "EmailConfirmationToken"("token");
