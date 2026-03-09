/*
  Warnings:

  - You are about to drop the column `stagename` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[username]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `password` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `username` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "User_stagename_idx";

-- DropIndex
DROP INDEX "User_stagename_key";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "stagename",
ADD COLUMN     "password" TEXT NOT NULL,
ADD COLUMN     "username" VARCHAR(50) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE INDEX "User_username_idx" ON "User"("username");
