-- CreateEnum
CREATE TYPE "review_placement" AS ENUM ('HOME', 'SERVICES');

-- AlterTable
ALTER TABLE "services" ADD COLUMN     "breadcrumb_title" TEXT,
ADD COLUMN     "footer_title" TEXT,
ADD COLUMN     "intro_title" TEXT,
ADD COLUMN     "menu_title" TEXT,
ADD COLUMN     "nav_title" TEXT,
ADD COLUMN     "page_title" TEXT,
ADD COLUMN     "price_note" TEXT,
ADD COLUMN     "prices_title" TEXT,
ADD COLUMN     "stages_title" TEXT;

-- AlterTable
ALTER TABLE "service_stages" ADD COLUMN     "badge" TEXT;

-- AlterTable
ALTER TABLE "service_images" ALTER COLUMN "image_url" DROP NOT NULL;

-- AlterTable
ALTER TABLE "doctor_services" ADD COLUMN     "sort_order" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "reviews" ADD COLUMN     "placement" "review_placement";

-- CreateTable
CREATE TABLE "clinic_info" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "address" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "about" TEXT NOT NULL,
    "hours_short" TEXT NOT NULL,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "clinic_info_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clinic_hours" (
    "id" SERIAL NOT NULL,
    "position" INTEGER NOT NULL,
    "days" TEXT NOT NULL,
    "time" TEXT NOT NULL,

    CONSTRAINT "clinic_hours_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "clinic_hours_position_key" ON "clinic_hours"("position");


-- CheckConstraint
ALTER TABLE "clinic_info" ADD CONSTRAINT "clinic_info_single_row_check" CHECK ("id" = 1);

-- EnableRLS
ALTER TABLE "clinic_info" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "clinic_hours" ENABLE ROW LEVEL SECURITY;
