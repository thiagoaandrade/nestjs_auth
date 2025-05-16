-- CreateEnum
CREATE TYPE "Provider" AS ENUM ('google', 'local');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "provider" "Provider" NOT NULL DEFAULT 'local',
ALTER COLUMN "password" DROP NOT NULL;
