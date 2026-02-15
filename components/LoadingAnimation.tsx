export default function LoadingAnimation() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex flex-col items-center gap-6">
        <div className="w-16 h-16 border-4 border-blue-200 dark:border-blue-900 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin" />
        <p className="text-slate-600 dark:text-slate-400 text-lg font-semibold">
          Loading trends...
        </p>
      </div>
    </div>
  )
}
