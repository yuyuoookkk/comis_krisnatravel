import type { Metadata } from "next"
import AdminDashboard from "@/components/AdminDashboard"
import { BRAND_NAME } from "@/lib/contact"

export const metadata: Metadata = {
  title: `Review dashboard | ${BRAND_NAME}`,
  robots: { index: false, follow: false },
}

export default function AdminPage() {
  return (
    <main className="admin">
      <AdminDashboard />
    </main>
  )
}
