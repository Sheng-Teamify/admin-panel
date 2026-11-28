import { Page } from '@/components/layout/Page'

import { AdminsCard } from './AdminsCard'
import { CategoriesCard } from './CategoriesCard'
import { PagesCard } from './PagesCard'

export function SettingsPage() {
  return (
    <Page title="Settings" description="Manage categories, app pages and who can access this panel.">
      <div className="grid items-start gap-6 xl:grid-cols-3">
        <CategoriesCard />
        <PagesCard />
        <AdminsCard />
      </div>
    </Page>
  )
}
