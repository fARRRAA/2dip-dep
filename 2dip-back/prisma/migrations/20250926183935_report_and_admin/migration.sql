-- CreateEnum
CREATE TYPE "ReportType" AS ENUM ('VIDEO', 'USER');

-- CreateEnum
CREATE TYPE "ReportReason" AS ENUM ('SEXUAL_CONTENT', 'VIOLENT_OR_GRAPHIC_SCENES', 'HARASSMENT_OR_BULLYING', 'HARMFUL_OR_DANGEROUS_ACTIONS', 'SUICIDE_OR_SELF_HARM', 'MISINFORMATION', 'CHILD_ABUSE', 'TERRORISM_PROMOTION', 'SPAM_OR_MISLEADING', 'ILLEGAL_CONTENT', 'HATE_SPEECH');

-- CreateEnum
CREATE TYPE "ReportStatus" AS ENUM ('PENDING', 'REVIEWED', 'RESOLVED', 'DISMISSED');

-- CreateTable
CREATE TABLE "report" (
    "id" TEXT NOT NULL,
    "type" "ReportType" NOT NULL,
    "reason" "ReportReason" NOT NULL,
    "description" TEXT,
    "status" "ReportStatus" NOT NULL DEFAULT 'PENDING',
    "reporter_id" TEXT NOT NULL,
    "reported_user_id" TEXT,
    "reported_video_id" TEXT,
    "reviewed_by_id" TEXT,
    "admin_notes" TEXT,
    "resolution" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "reviewed_at" TIMESTAMP(3),

    CONSTRAINT "report_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "report" ADD CONSTRAINT "report_reporter_id_fkey" FOREIGN KEY ("reporter_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report" ADD CONSTRAINT "report_reported_user_id_fkey" FOREIGN KEY ("reported_user_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report" ADD CONSTRAINT "report_reported_video_id_fkey" FOREIGN KEY ("reported_video_id") REFERENCES "video"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report" ADD CONSTRAINT "report_reviewed_by_id_fkey" FOREIGN KEY ("reviewed_by_id") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;
