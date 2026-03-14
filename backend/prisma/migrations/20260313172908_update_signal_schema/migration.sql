/*
  Warnings:

  - The primary key for the `Signal` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Signal` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `category` to the `Signal` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `Signal` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Signal" DROP CONSTRAINT "Signal_pkey",
ADD COLUMN     "category" TEXT NOT NULL,
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "published_at" TIMESTAMP(3),
ADD COLUMN     "sources" TEXT[],
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ALTER COLUMN "score" DROP DEFAULT,
ALTER COLUMN "score" SET DATA TYPE DOUBLE PRECISION,
ADD CONSTRAINT "Signal_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE INDEX "Signal_score_idx" ON "Signal"("score");

-- CreateIndex
CREATE INDEX "Signal_created_at_idx" ON "Signal"("created_at");
