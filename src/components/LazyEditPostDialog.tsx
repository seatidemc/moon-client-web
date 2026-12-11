import { lazy, Suspense, useEffect, useState } from 'react'

import { LazyDialogFallback } from '@/components/LazyDialogFallback'
import type { ReplyReferenceOption } from '@/lib/reply-reference-options'

const EditPostDialog = lazy(() =>
  import('@/components/EditPostDialog').then((module) => ({
    default: module.EditPostDialog,
  })),
)

interface LazyEditPostDialogProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  initialTitle?: string
  initialContent: string
  onSave: (values: { title: string; content: string }) => Promise<void> | void
  floorOptions?: ReplyReferenceOption[]
  boardColor?: string
}

/**
 * 编辑弹窗只在第一次打开时下载 TipTap。关闭时继续保留已加载的组件，
 * 使编辑器的退场动画和调用方清空 editTarget 的时序保持原样。
 */
export function LazyEditPostDialog(props: LazyEditPostDialogProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (props.isOpen) setMounted(true)
  }, [props.isOpen])

  if (!mounted) return null

  return (
    <Suspense
      fallback={
        <LazyDialogFallback isOpen={props.isOpen} label="正在加载编辑弹窗…" />
      }
    >
      <EditPostDialog {...props} />
    </Suspense>
  )
}
