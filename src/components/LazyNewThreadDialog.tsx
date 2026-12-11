import { lazy, Suspense, useEffect, useState } from 'react'

import { LazyDialogFallback } from '@/components/LazyDialogFallback'

const NewThreadDialog = lazy(() =>
  import('@/components/NewThreadDialog').then((module) => ({
    default: module.NewThreadDialog,
  })),
)

interface LazyNewThreadDialogProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  boardId?: number
}

/**
 * 发帖弹窗及其 TipTap 编辑器的独立入口。组件在第一次打开前完全不挂载，
 * 打开后保留挂载状态，让关闭动画和 HeroUI 的焦点恢复继续正常工作。
 */
export function LazyNewThreadDialog(props: LazyNewThreadDialogProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (props.isOpen) setMounted(true)
  }, [props.isOpen])

  if (!mounted) return null

  return (
    <Suspense
      fallback={
        <LazyDialogFallback isOpen={props.isOpen} label="正在加载发帖编辑器…" />
      }
    >
      <NewThreadDialog {...props} />
    </Suspense>
  )
}
