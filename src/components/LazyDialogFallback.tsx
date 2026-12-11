interface LazyDialogFallbackProps {
  isOpen: boolean
  label: string
}

/** 编辑相关 chunk 首次下载期间的轻量遮罩，不额外引入弹窗运行时代码。 */
export function LazyDialogFallback({
  isOpen,
  label,
}: LazyDialogFallbackProps) {
  if (!isOpen) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-2xl rounded-3xl border border-border bg-surface p-5 shadow-xl">
        <p className="text-sm text-muted">{label}</p>
        <div
          aria-hidden="true"
          className="mt-4 h-11 animate-pulse rounded-xl bg-default-soft"
        />
        <div
          aria-hidden="true"
          className="mt-3 h-48 animate-pulse rounded-xl bg-default-soft"
        />
      </div>
    </div>
  )
}
