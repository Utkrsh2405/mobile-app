import SettingsForm from "@/components/admin/settings-form"
import { getSiteConfig } from "@/lib/settings-actions"

export default async function SettingsPage() {
  const config = await getSiteConfig()

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Global Settings</h3>
        <p className="text-sm text-muted-foreground">
          Manage your website's global appearance and configuration.
        </p>
      </div>
      <SettingsForm config={config} />
    </div>
  )
}