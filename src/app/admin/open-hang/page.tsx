import { getAllOpenPractices } from "@/lib/prisma/openPractice";
import OpenPracticePage from "@/components/pages/admin/OpenPracticePage";

export const dynamic = "force-dynamic";

export default async function AdminOpenPracticePage() {
  const practices = await getAllOpenPractices();
  return <OpenPracticePage initialPractices={practices} />;
}
