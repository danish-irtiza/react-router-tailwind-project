import { Link } from 'react-router-dom'

const stats = [
  { value: '12K+', label: 'Active Users' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '200+', label: 'Integrations' },
  { value: '4.9★', label: 'Average Rating' },
]

const features = [
  { icon: '⚡', title: 'Blazing Fast', desc: 'Sub-100ms response times. Your users will never wait.' },
  { icon: '🔒', title: 'Secure by Default', desc: 'Enterprise-grade encryption and compliance built in.' },
  { icon: '📊', title: 'Smart Analytics', desc: 'Real-time insights that actually drive decisions.' },
  { icon: '🌍', title: 'Global Scale', desc: 'Deploy across 30+ regions in a single click.' },
  { icon: '🛠️', title: 'Developer First', desc: 'Clean APIs, great docs, and SDKs for every stack.' },
  { icon: '🤝', title: 'Team Ready', desc: 'Collaborate, comment, and ship together seamlessly.' },
]

const steps = [
  { step: '01', title: 'Create an account', desc: 'Sign up in seconds — no credit card required.' },
  { step: '02', title: 'Set up your workspace', desc: 'Connect your tools and invite your team.' },
  { step: '03', title: 'Start building', desc: 'Launch your first project and watch it grow.' },
]

const testimonials = [
  { name: 'Aisha Rahman', role: 'Lead Engineer, Techwave', quote: 'This platform cut our deployment time in half. Absolutely essential for our team.', avatar: 'AR' },
  { name: 'James Okafor', role: 'Founder, BuildLabs', quote: 'The cleanest developer experience I have ever had. Nothing else comes close.', avatar: 'JO' },
  { name: 'Sara Malik', role: 'CTO, Nexify', quote: 'Switched from 3 different tools to just this. My team loves it.', avatar: 'SM' },
]

function Home() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Georgia', serif" }}>


      <section className="relative overflow-hidden text-white bg-gray-950">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 bg-orange-600 rounded-full left-1/4 w-96 h-96 opacity-10 blur-3xl" />
          <div className="absolute bottom-0 rounded-full right-1/4 w-80 h-80 bg-amber-500 opacity-10 blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col items-center max-w-screen-xl gap-16 px-6 mx-auto py-28 md:py-36 md:flex-row">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block px-3 py-1 mb-6 font-mono text-xs tracking-widest text-orange-400 uppercase border border-orange-800 rounded-full">
              Now in Public Beta
            </span>
            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
              Build faster. <br />
              <span className="text-orange-400">Ship smarter.</span>
            </h1>
            <p className="max-w-lg mx-auto mb-10 text-lg text-gray-400 md:text-xl md:mx-0">
              The all-in-one platform for modern teams. Manage projects, track analytics, and collaborate — all in one place.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
              <Link to="/product" className="px-8 py-3 font-medium text-center text-white transition-all bg-orange-600 rounded-lg hover:bg-orange-700">
                Explore Product →
              </Link>
              <Link to="/about" className="px-8 py-3 font-medium text-center text-gray-300 transition-all border border-gray-600 rounded-lg hover:border-gray-400">
                Learn More
              </Link>
            </div>
          </div>

       
          <div className="flex-1 w-full max-w-md">
            <div className="p-6 bg-gray-900 border border-gray-800 shadow-2xl rounded-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="ml-2 font-mono text-xs text-gray-500">dashboard.jsx</span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80"
                alt="Dashboard preview"
                className="object-cover w-full rounded-xl"
              />
              <div className="grid grid-cols-2 gap-3 mt-4">
                {[['↑ 24%', 'Revenue'], ['↓ 8ms', 'Latency']].map(([val, label]) => (
                  <div key={label} className="p-3 bg-gray-800 rounded-lg">
                    <p className="text-lg font-bold text-orange-400">{val}</p>
                    <p className="text-xs text-gray-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="px-6 py-10 bg-orange-700">
        <div className="grid max-w-screen-xl grid-cols-2 gap-8 mx-auto text-center text-white md:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-bold">{value}</p>
              <p className="mt-1 text-sm text-orange-200">{label}</p>
            </div>
          ))}
        </div>
      </section>

 
      <section className="px-6 py-24 bg-gray-50">
        <div className="max-w-screen-xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">Everything your team needs</h2>
            <p className="max-w-xl mx-auto text-lg text-gray-500">One platform, zero compromises. Built for speed, security, and scale.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="p-6 transition-all bg-white border border-gray-100 shadow-sm rounded-xl hover:shadow-md hover:-translate-y-1">
                <div className="mb-3 text-3xl">{f.icon}</div>
                <h3 className="mb-1 text-lg font-semibold text-gray-900">{f.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="px-6 py-24 bg-white">
        <div className="max-w-screen-xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">Get started in minutes</h2>
            <p className="text-lg text-gray-500">No complex setup. No long onboarding. Just results.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.step} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-full h-px bg-orange-200 z-0" />
                )}
                <div className="relative z-10 inline-flex items-center justify-center w-16 h-16 mb-4 text-xl font-bold text-white bg-orange-700 rounded-full">
                  {s.step}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="px-6 py-24 text-white bg-gray-950">
        <div className="max-w-screen-xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">Trusted by builders worldwide</h2>
            <p className="text-lg text-gray-400">Real teams. Real results. Real love.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="p-6 bg-gray-900 border border-gray-800 rounded-xl">
                <p className="mb-6 text-sm italic leading-relaxed text-gray-300">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 text-sm font-bold bg-orange-700 rounded-full">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="px-6 py-24 text-center text-white bg-orange-700">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">Ready to build something great?</h2>
        <p className="max-w-xl mx-auto mb-8 text-lg text-orange-100">
          Join 12,000+ teams already using our platform. Start free — no credit card needed.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link to="/product" className="px-10 py-3 font-semibold text-orange-700 transition-all bg-white rounded-lg hover:bg-orange-50">
            Get Started Free
          </Link>
          <Link to="/about" className="px-10 py-3 text-white transition-all border border-orange-300 rounded-lg hover:bg-orange-600">
            Learn More
          </Link>
        </div>
      </section>

    </div>
  )
}

export default Home