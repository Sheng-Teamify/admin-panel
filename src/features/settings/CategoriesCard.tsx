import { Pencil, Plus, Tags, Trash2 } from 'lucide-react'

import { useDialogs } from '@/components/feedback/dialogContext'
import { Button, IconButton } from '@/components/ui/Button'
import { SectionCard } from '@/components/ui/Card'
import { ListRow } from '@/components/ui/ListRow'
import { useSettingsStore } from '@/store/settingsStore'

export function CategoriesCard() {
  const categories = useSettingsStore((s) => s.categories)
  const { addCategory, renameCategory, removeCategory } = useSettingsStore.getState()
  const { prompt, confirm } = useDialogs()

  const add = async () => {
    const name = await prompt({
      title: 'Add business category',
      label: 'Category name',
      placeholder: 'Bakery and cakes',
      note: 'Shows in the Category list when a user sets up a business.',
      confirmLabel: 'Add',
    })
    if (name) addCategory(name)
  }

  const rename = async (current: string) => {
    const name = await prompt({ title: 'Rename category', label: 'Category name', initialValue: current })
    if (name) renameCategory(current, name)
  }

  const remove = async (name: string) => {
    const ok = await confirm({
      title: `Remove "${name}"?`,
      message: 'Businesses already in this category keep it.',
      confirmLabel: 'Remove',
      danger: true,
    })
    if (ok) removeCategory(name)
  }

  return (
    <SectionCard
      title="Business categories"
      description={`${categories.length} categories shown in business setup`}
      icon={Tags}
      tone="gold"
    >
      <div className="flex flex-col">
        {categories.map((c) => (
          <ListRow
            key={c}
            leading={<span className="size-2 shrink-0 rounded-full bg-brand/70" />}
            actions={
              <>
                <IconButton label={`Rename ${c}`} onClick={() => rename(c)}>
                  <Pencil size={15} />
                </IconButton>
                <IconButton label={`Remove ${c}`} tone="danger" onClick={() => remove(c)}>
                  <Trash2 size={15} />
                </IconButton>
              </>
            }
          >
            {c}
          </ListRow>
        ))}
      </div>
      <Button variant="outline" className="mt-4 self-start" onClick={add}>
        <Plus size={16} />
        Add category
      </Button>
    </SectionCard>
  )
}
