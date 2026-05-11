export default function Home() {
  return (
    <>
      {/* HEADER */}
      <header className="absolute top-0 left-0 right-0 z-30">
        <nav className="max-w-[1328px] mx-auto flex items-center justify-between h-20 px-6 lg:px-8">
          <a href="#" className="flex items-center" aria-label="Escher home">
            <img src="/assets/logo.svg" alt="Escher" className="h-6 w-auto" />
          </a>
          <div className="flex items-center gap-3">
            <a href="/docs" className="text-white text-base font-medium px-5 py-3 rounded-lg transition-all duration-200 ease-out hover:bg-white/15 hover:backdrop-blur-sm">Docs</a>
            <a href="/download" className="bg-white text-ink text-base font-medium px-6 py-2 h-10 inline-flex items-center rounded-lg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/15 active:translate-y-0">Download</a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative pt-[120px] pb-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src="/assets/hero-bg.png" alt="" className="absolute inset-0 w-full h-full object-cover object-center" />
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-white"></div>
        </div>

        <div className="max-w-[1328px] mx-auto px-6 lg:px-8 text-center">
          <h1 className="display text-white text-[44px] leading-[1.05] sm:text-[56px] sm:leading-[64px] font-normal max-w-[760px] mx-auto">
            Escher is your AI agent for cloud operations
          </h1>
          <p className="mt-5 text-white text-lg sm:text-xl leading-7 max-w-[844px] mx-auto">
            It builds a live map of every resource, relationship, and dependency so when costs spiral, configs drift, or an outage hits — you spend minutes on the answer instead of hours on the search.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="/download" className="group inline-flex items-center gap-2 bg-white text-ink h-12 px-6 rounded-lg font-medium transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/20 active:translate-y-0">
              <span>Download for MacOS</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-y-0.5">
                <path d="M10 13.5L5.5 9l1.06-1.06L9.25 10.62V3h1.5v7.62l2.69-2.68L14.5 9 10 13.5zM4 16h12v1.5H4V16z" fill="currentColor" />
              </svg>
            </a>
            <a href="/onboarding-kit" className="inline-flex items-center h-12 px-6 rounded-lg font-medium text-white border border-white/40 transition-all duration-200 ease-out hover:bg-white hover:text-ink hover:border-white">
              Onboarding Kit
            </a>
          </div>

          <div className="relative mt-16 mx-auto max-w-[1280px]">
            <div className="relative rounded-[18px] bg-white/30 backdrop-blur-sm p-2 pt-8 window-shadow">
              <div className="absolute top-3 left-5 dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <div className="rounded-lg overflow-hidden bg-white">
                <video src="/assets/hero.mp4" autoPlay muted loop playsInline preload="metadata" className="w-full h-auto block"></video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOWS */}
      <section className="py-24" id="workflows">
        <div className="max-w-[1328px] mx-auto px-6 lg:px-8">
          <h2 className="display text-center text-4xl sm:text-[48px] sm:leading-[52px] font-normal mb-16">Your workflows</h2>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-3 grid lg:grid-cols-[420px_1fr] gap-6 items-center">
              <div className="px-2 lg:px-8">
                <h3 className="text-[28px] sm:text-[32px] leading-9 font-normal display">Multi-Cloud AMA</h3>
                <p className="mt-6 text-base leading-6 text-muted">
                  Ask Escher anything about your AWS and Azure environments: what's running, what it costs, what's at risk. It answers from live data across every service, account, and region. Like having a teammate who knows your entire infrastructure inside out and is always there when you need them.
                </p>
              </div>
              <div className="relative h-[420px] sm:h-[560px] lg:h-[680px] rounded-lg overflow-hidden">
                <img src="/assets/wf-multicloud-bg.png" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-12">
                  <div className="relative w-full max-w-[640px] aspect-square rounded-2xl bg-white/30 p-2 pt-7 window-shadow overflow-hidden">
                    <div className="absolute top-3 left-4 dots" aria-hidden="true"><span></span><span></span><span></span></div>
                    <div className="rounded-lg overflow-hidden bg-white w-full h-[calc(100%-32px)]">
                      <video src="/assets/wf-multicloud.mp4" autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover block"></video>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-3 grid lg:grid-cols-[1fr_420px] gap-6 items-center">
              <div className="relative h-[420px] sm:h-[560px] lg:h-[680px] rounded-lg overflow-hidden">
                <img src="/assets/wf-cross-bg.png" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-12">
                  <div className="relative w-full max-w-[640px] aspect-square rounded-2xl bg-white/30 p-2 pt-7 window-shadow overflow-hidden">
                    <div className="absolute top-3 left-4 dots" aria-hidden="true"><span></span><span></span><span></span></div>
                    <div className="rounded-lg overflow-hidden bg-white w-full h-[calc(100%-32px)]">
                      <video src="/assets/wf-cross.mp4" autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover block"></video>
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-2 lg:px-8">
                <h3 className="text-[28px] sm:text-[32px] leading-9 font-normal display">Cross-Service Analysis</h3>
                <p className="mt-6 text-base leading-6 text-muted">
                  A cost spike, a compliance gap, a misconfigured service, each looks isolated until you zoom out and see they're connected. Cross-Service Analysis gives you that view across cost data, estate scans, and built-in checks for SOC 2, GDPR, HIPAA, ISO 27001. Comes back with the kind of read you'd get from someone who's seen this exact problem a hundred times before.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-3 grid lg:grid-cols-[420px_1fr] gap-6 items-center">
              <div className="px-2 lg:px-8">
                <h3 className="text-[28px] sm:text-[32px] leading-9 font-normal display">Jira/Linear Workspace</h3>
                <p className="mt-6 text-base leading-6 text-muted">
                  Search, create, update, and triage Jira issues without stepping away from the investigation. Ask Escher to file a ticket, update a status, or pull open issues for a cloud service. It stays in sync so issues reflect what's actually happening in real time. The kind of thing that slips during an RCA.
                </p>
              </div>
              <div className="relative h-[420px] sm:h-[560px] lg:h-[680px] rounded-lg overflow-hidden">
                <img src="/assets/wf-linear-bg.png" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-12">
                  <div className="relative w-full max-w-[640px] aspect-square rounded-2xl bg-white/30 p-2 pt-7 window-shadow overflow-hidden">
                    <div className="absolute top-3 left-4 dots" aria-hidden="true"><span></span><span></span><span></span></div>
                    <div className="rounded-lg overflow-hidden bg-white w-full h-[calc(100%-32px)]">
                      <video src="/assets/wf-linear.mp4" autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover block"></video>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMPT CARDS */}
      <section className="py-24" id="prompts">
        <div className="max-w-[1328px] mx-auto px-6 lg:px-8">
          <h2 className="display text-center text-4xl sm:text-[48px] sm:leading-[52px] font-normal mb-16">Prompt away your problems</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <article className="bg-white border border-[#eee] rounded-[12px] p-4 flex flex-col gap-4">
              <span className="self-start font-mono text-[11px] leading-[14px] px-2.5 py-1 rounded bg-[#fef5e5] text-[#d49802]">Resource Management</span>
              <div>
                <h3 className="text-xl leading-6 display">CPU spike investigation</h3>
                <p className="mt-1.5 text-base leading-6 text-soft">Analyze recent CPU spikes across your infrastructure and identify root causes.</p>
              </div>
              <img src="/assets/prompt-cpu-spike.png" alt="" className="w-full h-[200px] object-cover rounded-md bg-[#f2f2f2]" />
            </article>

            <article className="bg-white border border-[#eee] rounded-[12px] p-4 flex flex-col gap-4">
              <span className="self-start font-mono text-[11px] leading-[14px] px-2.5 py-1 rounded bg-[#d8ffe6] text-[#0aba75]">Cost Optimization</span>
              <div>
                <h3 className="text-xl leading-6 display">Cost Driver Breakdown</h3>
                <p className="mt-1.5 text-base leading-6 text-soft">Break down cloud spending by service, region, and team to find top cost drivers.</p>
              </div>
              <img src="/assets/prompt-cost-driver.png" alt="" className="w-full h-[200px] object-cover rounded-md bg-[#f2f2f2]" />
            </article>

            <article className="bg-white border border-[#eee] rounded-[12px] p-4 flex flex-col gap-4">
              <span className="self-start font-mono text-[11px] leading-[14px] px-2.5 py-1 rounded bg-[#d8ffe6] text-[#0aba75]">Cost Optimization</span>
              <div>
                <h3 className="text-xl leading-6 display">Idle resource detection</h3>
                <p className="mt-1.5 text-base leading-6 text-soft">Detect idle or unused resources that are still incurring charges.</p>
              </div>
              <img src="/assets/prompt-idle.png" alt="" className="w-full h-[200px] object-cover rounded-md bg-[#f2f2f2]" />
            </article>

            <article className="bg-white border border-[#eee] rounded-[12px] p-4 flex flex-col gap-4">
              <span className="self-start font-mono text-[11px] leading-[14px] px-2.5 py-1 rounded bg-[#fef5e5] text-[#d49802]">Resource Management</span>
              <div>
                <h3 className="text-xl leading-6 display">Capacity Planning</h3>
                <p className="mt-1.5 text-base leading-6 text-soft">Forecast resource needs based on current growth trends and usage patterns.</p>
              </div>
              <img src="/assets/prompt-capacity.png" alt="" className="w-full h-[200px] object-cover rounded-md bg-[#f2f2f2]" />
            </article>

            <article className="bg-white border border-[#eee] rounded-[12px] p-4 flex flex-col gap-4">
              <span className="self-start font-mono text-[11px] leading-[14px] px-2.5 py-1 rounded bg-[#fff3f2] text-[#ff7a70]">Security &amp; Compliance</span>
              <div>
                <h3 className="text-xl leading-6 display">Security Posture Review</h3>
                <p className="mt-1.5 text-base leading-6 text-soft">Assess your overall cloud security posture and highlight critical gaps.</p>
              </div>
              <img src="/assets/prompt-security.png" alt="" className="w-full h-[200px] object-cover rounded-md bg-[#f2f2f2]" />
            </article>

            <article className="bg-white border border-[#eee] rounded-[12px] p-4 flex flex-col gap-4">
              <span className="self-start font-mono text-[11px] leading-[14px] px-2.5 py-1 rounded bg-[#fff3f2] text-[#ff7a70]">Security &amp; Compliance</span>
              <div>
                <h3 className="text-xl leading-6 display">Compliance Report</h3>
                <p className="mt-1.5 text-base leading-6 text-soft">Generate a compliance status report against common frameworks like SOC II or CIS.</p>
              </div>
              <img src="/assets/prompt-compliance.png" alt="" className="w-full h-[200px] object-cover rounded-md bg-[#f2f2f2]" />
            </article>
          </div>
        </div>
      </section>

      {/* SOLVING FOR REAL PAIN */}
      <section className="py-24 relative overflow-hidden" id="pain">
        <div className="max-w-[1328px] mx-auto px-6 lg:px-8 text-center">
          <h2 className="display text-4xl sm:text-[48px] sm:leading-[52px] font-normal mb-20">Solving for real pain</h2>
        </div>

        <div className="relative max-w-[1324px] mx-auto h-[860px] hidden md:block">
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[1100px] rounded-full opacity-50 pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(255,200,170,0.45), transparent 60%)" }}
          ></div>
          <div className="absolute left-[-2%] top-[2%] w-[36%] rotate-[12deg] pain-card">
            <img src="/assets/pain-reddit-ec2.png" alt="" className="w-full h-auto rounded-lg block" />
          </div>
          <div className="absolute right-[1%] top-[-3%] w-[34%] rotate-[-14deg] pain-card">
            <img src="/assets/pain-reddit-iam.png" alt="" className="w-full h-auto rounded-lg block" />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 top-[34%] w-[36%] -rotate-[4deg] pain-card z-10">
            <img src="/assets/pain-twitter.png" alt="" className="w-full h-auto rounded-lg block" />
          </div>
          <div className="absolute right-[2%] bottom-[3%] w-[36%] rotate-[8deg] pain-card">
            <img src="/assets/pain-reddit-s3.png" alt="" className="w-full h-auto rounded-lg block" />
          </div>
          <div className="absolute left-[1%] bottom-[2%] w-[38%] rotate-[23deg] pain-card">
            <img src="/assets/pain-reddit-devops.png" alt="" className="w-full h-auto rounded-lg block" />
          </div>
        </div>

        <div className="md:hidden max-w-md mx-auto px-6 space-y-4 mt-6">
          <div className="pain-card"><img src="/assets/pain-reddit-ec2.png" alt="" className="w-full rounded-lg" /></div>
          <div className="pain-card"><img src="/assets/pain-reddit-iam.png" alt="" className="w-full rounded-lg" /></div>
          <div className="pain-card"><img src="/assets/pain-twitter.png" alt="" className="w-full rounded-lg" /></div>
          <div className="pain-card"><img src="/assets/pain-reddit-s3.png" alt="" className="w-full rounded-lg" /></div>
          <div className="pain-card"><img src="/assets/pain-reddit-devops.png" alt="" className="w-full rounded-lg" /></div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24" id="faqs">
        <div className="max-w-[1328px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="font-mono text-sm text-[#42403d] bg-white px-3 py-1.5 rounded-md shadow-sm border border-line/60 mb-8">FAQs</span>
            <h2 className="display text-4xl sm:text-[48px] sm:leading-[52px] font-normal max-w-[900px]">
              Questions from CTOs, Directors of Engineering, and Cloud Architects
            </h2>
          </div>

          <div className="max-w-[1320px] mx-auto divide-y divide-line">
            <details open className="py-6">
              <summary className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-normal display">What is Escher?</h3>
                <span className="chev p-1.5 inline-flex items-center justify-center" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#1d1c1b" strokeWidth="2" strokeLinecap="round" /></svg>
                </span>
              </summary>
              <p className="mt-3 text-base text-[#7b7b7b] max-w-[1000px]">
                Escher is a conversational AI platform for cloud management. It lets you design, manage, analyze, and interact with your cloud infrastructure (AWS, Azure, or both) using natural language. Think of it as having a cloud engineer you can talk to.
              </p>
            </details>

            <details className="py-6">
              <summary className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-normal display">What cloud providers does Escher support?</h3>
                <span className="chev p-1.5 inline-flex items-center justify-center" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#1d1c1b" strokeWidth="2" strokeLinecap="round" /></svg>
                </span>
              </summary>
              <p className="mt-3 text-base text-[#7b7b7b] max-w-[1000px]">
                Escher currently supports Amazon Web Services (AWS) and Microsoft Azure. You can connect one or both providers. Multi-cloud setups are fully supported.
              </p>
            </details>

            <details className="py-6">
              <summary className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-normal display">How long does setup take?</h3>
                <span className="chev p-1.5 inline-flex items-center justify-center" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#1d1c1b" strokeWidth="2" strokeLinecap="round" /></svg>
                </span>
              </summary>
              <p className="mt-3 text-base text-[#7b7b7b] max-w-[1000px]">
                Most teams are running their first query within ten minutes. Connect a read-only role for AWS and/or Azure, run the local agent, and you're set.
              </p>
            </details>

            <details className="py-6">
              <summary className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-normal display">Does Escher store my cloud credentials?</h3>
                <span className="chev p-1.5 inline-flex items-center justify-center" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#1d1c1b" strokeWidth="2" strokeLinecap="round" /></svg>
                </span>
              </summary>
              <p className="mt-3 text-base text-[#7b7b7b] max-w-[1000px]">
                No. Credentials never leave your machine — Escher uses your local AWS/Azure session. Execution is local-first by design.
              </p>
            </details>

            <details className="py-6">
              <summary className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-normal display">Where is my cloud data stored?</h3>
                <span className="chev p-1.5 inline-flex items-center justify-center" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#1d1c1b" strokeWidth="2" strokeLinecap="round" /></svg>
                </span>
              </summary>
              <p className="mt-3 text-base text-[#7b7b7b] max-w-[1000px]">
                The live map of your estate is built and queried locally. Only the data you choose to share with the agent — like a question or a snippet — leaves your machine.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* AGENT WITH BOUNDARIES */}
      <section className="py-24" id="boundaries">
        <div className="max-w-[1328px] mx-auto px-6 lg:px-8">
          <h2 className="display text-center text-4xl sm:text-[48px] sm:leading-[52px] font-normal mb-16">An agent with boundaries.</h2>

          <div className="grid lg:grid-cols-3 gap-6">
            <article className="bg-white border border-[#eee] rounded-[11px] p-4 flex flex-col gap-3 h-[482px]">
              <span className="self-start font-mono text-[11px] px-2.5 py-1 rounded bg-[#f6f6f6] text-[#999]">Security</span>
              <h3 className="text-xl leading-6 display">Local-first architecture.</h3>
              <p className="text-base leading-6 text-soft">Credentials never leave your machine. Execution happens locally.</p>
              <div className="flex-1 bg-[#f6f6f6] rounded-md overflow-hidden">
                <img src="/assets/boundary-local.png" alt="" className="w-full h-full object-cover" />
              </div>
            </article>

            <article className="bg-white border border-[#eee] rounded-[11px] p-4 flex flex-col gap-3 h-[482px]">
              <span className="self-start font-mono text-[11px] px-2.5 py-1 rounded bg-[#f6f6f6] text-[#999]">Scope &amp; Control</span>
              <h3 className="text-xl leading-6 display">Read-only by default.</h3>
              <p className="text-base leading-6 text-soft">Scoped write permissions per action. Approval required before execution.</p>
              <div className="flex-1 bg-[#f6f6f6] rounded-md overflow-hidden">
                <img src="/assets/boundary-readonly.png" alt="" className="w-full h-full object-cover" />
              </div>
            </article>

            <article className="bg-white border border-[#eee] rounded-[11px] p-4 flex flex-col gap-3 h-[482px]">
              <span className="self-start font-mono text-[11px] px-2.5 py-1 rounded bg-[#f6f6f6] text-[#999]">Compliance</span>
              <h3 className="text-xl leading-6 display">SOC 2 Type II in progress.</h3>
              <p className="text-base leading-6 text-soft">Encryption in transit and at rest. Least privilege for all integrations.</p>
              <div className="flex-1 bg-[#f6f6f6] rounded-md overflow-hidden">
                <img src="/assets/boundary-soc2.png" alt="" className="w-full h-full object-cover" />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="bg-cream py-24 lg:py-28" id="cta">
        <div className="max-w-[1328px] mx-auto px-6 lg:px-8 flex flex-col items-center text-center gap-12">
          <h2 className="display text-4xl sm:text-[48px] sm:leading-[52px] font-normal">Get started now</h2>
          <a href="/download" className="group inline-flex items-center gap-2 bg-ink text-white h-12 px-6 rounded-lg font-medium transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/25 active:translate-y-0">
            <span>Download for MacOS</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-y-0.5">
              <path d="M10 13.5L5.5 9l1.06-1.06L9.25 10.62V3h1.5v7.62l2.69-2.68L14.5 9 10 13.5zM4 16h12v1.5H4V16z" fill="currentColor" />
            </svg>
          </a>
        </div>
      </section>

      <footer className="bg-cream py-10 border-t border-line/60">
        <div className="max-w-[1328px] mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-soft">
          <div className="flex items-center gap-3">
            <img src="/assets/logo.svg" alt="Escher" className="h-5 w-auto" style={{ filter: "brightness(0)", opacity: 0.7 }} />
          </div>
          <p>© 2026 Escher. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
