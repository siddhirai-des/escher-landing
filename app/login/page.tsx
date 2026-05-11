export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ return_url?: string }>
}) {
  const { return_url: returnUrl = '/' } = await searchParams

  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-[400px]">
        <div className="w-full bg-white rounded-2xl border border-line/60 p-8 flex flex-col gap-6" style={{ boxShadow: '0 4px 24px -4px rgba(0,0,0,0.08)' }}>
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] text-[#999] bg-[#f6f6f6] self-start px-2.5 py-1 rounded">Beta Access</span>
            <h1 className="text-2xl font-normal display text-ink">Enter password to continue</h1>
            <p className="text-sm text-muted leading-5">This preview is invite-only. Enter your password to access the site.</p>
          </div>

          <form method="POST" action={returnUrl} className="flex flex-col gap-3">
            <input type="hidden" name="return_url" value={returnUrl} />
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              autoComplete="current-password"
              autoFocus
              className="w-full h-11 px-4 rounded-lg border border-line bg-white text-ink text-base placeholder:text-[#bbb] focus:outline-none focus:ring-2 focus:ring-ink/10 focus:border-ink/30 transition-colors"
            />
            <button
              type="submit"
              className="w-full h-11 bg-ink text-white text-base font-medium rounded-lg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 active:translate-y-0"
            >
              Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
