import { Button, Skeleton } from '@heroui/react'
import {
  lazy,
  Suspense,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
} from 'react'

import type { ReplyComposerHandle } from '@/components/ReplyComposer'

const ReplyComposer = lazy(() =>
  import('@/components/ReplyComposer').then((module) => ({
    default: module.ReplyComposer,
  })),
)

interface LazyReplyComposerProps {
  threadId: number
  locked: boolean
  canCompose: boolean
  onLogin: () => void
  ref?: Ref<ReplyComposerHandle>
}

function ReplyComposerSkeleton() {
  return (
    <div className="pointer-events-none sticky bottom-0 z-20 mt-auto">
      <div className="mx-auto w-full max-w-[69.25rem] px-4 pt-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:grid lg:grid-cols-[minmax(0,48rem)_18rem] lg:gap-5">
        <div className="pointer-events-auto min-w-0 rounded-2xl border border-field-border bg-field px-3 py-2">
          <Skeleton className="h-10 rounded-xl" />
        </div>
      </div>
    </div>
  )
}

function ReplyComposerTrigger({
  onOpen,
}: {
  onOpen: () => void
}) {
  return (
    <div className="pointer-events-none sticky bottom-0 z-20 mt-auto">
      <div className="mx-auto w-full max-w-[69.25rem] px-4 pt-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:grid lg:grid-cols-[minmax(0,48rem)_18rem] lg:gap-5">
        <button
          type="button"
          aria-label="回复内容"
          onClick={onOpen}
          className="pointer-events-auto flex h-12 min-w-0 items-center rounded-2xl border border-field-border bg-field px-4 text-left text-sm text-muted transition duration-150 hover:border-field-border-hover hover:bg-field-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
        >
          参与讨论…
        </button>
      </div>
    </div>
  )
}

/**
 * 回复区的首次交互会下载回复框及其 TipTap 依赖。楼层引用按钮也通过
 * imperative handle 触发同一个入口，并在编辑器就绪后补上待插入的楼层。
 */
export function LazyReplyComposer({
  threadId,
  locked,
  canCompose,
  onLogin,
  ref,
}: LazyReplyComposerProps) {
  const [activated, setActivated] = useState(false)
  const childRef = useRef<ReplyComposerHandle>(null)
  const pendingFloorsRef = useRef<number[]>([])

  const attachComposer = useCallback((composer: ReplyComposerHandle | null) => {
    childRef.current = composer
    if (!composer) return

    const pendingFloors = pendingFloorsRef.current.splice(0)
    if (pendingFloors.length === 0) return

    // 让父组件的 ref 与 ProseMirror 编辑器在首帧完成挂载后再插入引用。
    requestAnimationFrame(() => {
      for (const floor of pendingFloors) {
        composer.appendReplyReference(floor)
      }
    })
  }, [])

  useImperativeHandle(
    ref,
    () => ({
      appendReplyReference(floor) {
        setActivated(true)
        if (childRef.current) {
          childRef.current.appendReplyReference(floor)
        } else {
          pendingFloorsRef.current.push(floor)
        }
      },
    }),
    [],
  )

  if (locked) {
    return (
      <div className="pointer-events-none sticky bottom-0 z-20 mt-auto">
        <div className="mx-auto w-full max-w-[69.25rem] px-4 pt-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:grid lg:grid-cols-[minmax(0,48rem)_18rem] lg:gap-5">
          <div className="pointer-events-auto min-w-0 rounded-2xl border border-field-border bg-field px-3 py-2 text-sm text-muted">
            主题已锁定，无法回复
          </div>
        </div>
      </div>
    )
  }

  if (!canCompose) {
    return (
      <div className="pointer-events-none sticky bottom-0 z-20 mt-auto">
        <div className="mx-auto w-full max-w-[69.25rem] px-4 pt-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:grid lg:grid-cols-[minmax(0,48rem)_18rem] lg:gap-5">
          <div className="pointer-events-auto flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-field-border bg-field px-3 py-2">
            <p className="text-sm text-muted">登录后参与讨论。</p>
            <Button type="button" size="sm" variant="primary" onPress={onLogin}>
              登录
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (!activated) {
    return <ReplyComposerTrigger onOpen={() => setActivated(true)} />
  }

  return (
    <Suspense fallback={<ReplyComposerSkeleton />}>
      <ReplyComposer ref={attachComposer} threadId={threadId} />
    </Suspense>
  )
}

export type { ReplyComposerHandle }
