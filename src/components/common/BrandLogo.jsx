import { cn } from '@/lib/utils'
import { BRAND_PARTS } from '@/data/brandLogo'

/**
 * Visible brand heading only — Malayalam logo text with brand colors.
 * Does not alter SITE.name or any other English content.
 */
export default function BrandLogo({ className, partClassName, as: Tag = 'span' }) {
  return (
    <Tag className={cn('font-malayalam inline-flex items-baseline gap-[0.28em]', className)}>
      {BRAND_PARTS.map(({ text, color }) => (
        <span key={text} className={cn(partClassName)} style={{ color }}>
          {text}
        </span>
      ))}
    </Tag>
  )
}
