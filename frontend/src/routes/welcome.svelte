<script>
  import { link } from "svelte-routing";
</script>

<!-- Hero Section -->
<section class="hero-gradient min-h-screen flex items-center relative overflow-hidden">
  <div class="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23667eea' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>

  <div class="container mx-auto px-4 relative z-10">
    <div class="text-center max-w-4xl mx-auto">
      <div class="badge badge-outline badge-lg mb-6 animate-pulse">🤖 AI-Powered Job Application Bot</div>

      <h1 class="text-5xl md:text-7xl font-black mb-6 leading-tight">
        Fuck Manual<br>
        <span class="gradient-text">Job Applications</span>
      </h1>

      <p class="text-xl md:text-2xl mb-8 opacity-90 font-medium">
        Stop wasting hours on LinkedIn. Let our AI bot apply to hundreds of jobs while you sleep,
        answer employer questions, and customize your resume for each position.
      </p>

      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
        <a href="/choose-bot" use:link class="btn btn-primary btn-lg px-8 pulse-glow">🚀 Start Auto-Applying Now</a>
        <button class="btn btn-outline btn-lg px-8">📊 See How It Works</button>
      </div>

      <div class="stats stats-horizontal bg-base-200/50 backdrop-blur-sm shadow-2xl">
        <div class="stat place-items-center">
          <div class="stat-title text-primary">Jobs Applied</div>
          <div class="stat-value text-3xl">10K+</div>
        </div>
        <div class="stat place-items-center">
          <div class="stat-title text-secondary">Hours Saved</div>
          <div class="stat-value text-3xl">2,500+</div>
        </div>
        <div class="stat place-items-center">
          <div class="stat-title text-accent">Success Rate</div>
          <div class="stat-value text-3xl">89%</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Problem Section -->
<section class="py-20 bg-base-200">
  <div class="container mx-auto px-4">
    <div class="max-w-4xl mx-auto text-center">
      <h2 class="text-4xl md:text-5xl font-bold mb-12">
        Job Hunting is <span class="text-error">Broken</span>
      </h2>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="card bg-base-100 shadow-xl">
          <div class="card-body text-center">
            <div class="text-4xl mb-4">😩</div>
            <h3 class="card-title justify-center text-xl mb-2">Soul-Crushing Repetition</h3>
            <p>Copy-paste the same info 50 times. Fill out forms that ask for your resume, then ask for everything that's already on your resume.</p>
          </div>
        </div>
        <div class="card bg-base-100 shadow-xl">
          <div class="card-body text-center">
            <div class="text-4xl mb-4">⏰</div>
            <h3 class="card-title justify-center text-xl mb-2">Time Black Hole</h3>
            <p>Spend 10+ minutes per application. At 100 applications, that's 16+ hours of your life you'll never get back.</p>
          </div>
        </div>
        <div class="card bg-base-100 shadow-xl">
          <div class="card-body text-center">
            <div class="text-4xl mb-4">🎯</div>
            <h3 class="card-title justify-center text-xl mb-2">Generic Applications</h3>
            <p>One-size-fits-all resume. Same cover letter. Zero customization. Wonder why you're not getting callbacks?</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Solution Section -->
<section class="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
  <div class="container mx-auto px-4">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-6">The <span class="gradient-text">Automation</span> Solution</h2>
        <p class="text-xl opacity-90">Stop being a human form-filling machine. Let AI handle the grunt work.</p>
      </div>
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <!-- Left cards -->
        <div class="space-y-8">
          <div class="card bg-base-100 shadow-xl card-glow">
            <div class="card-body">
              <div class="flex items-center gap-4 mb-4">
                <div class="badge badge-primary badge-lg">🤖</div>
                <h3 class="card-title text-xl">AI-Powered Applications</h3>
              </div>
              <p>Bot applies to hundreds of jobs automatically. Filters by your criteria. Handles all the clicking and form-filling bullshit.</p>
            </div>
          </div>
          <div class="card bg-base-100 shadow-xl card-glow">
            <div class="card-body">
              <div class="flex items-center gap-4 mb-4">
                <div class="badge badge-secondary badge-lg">💬</div>
                <h3 class="card-title text-xl">Smart Question Answering</h3>
              </div>
              <p>AI reads employer questions and answers them intelligently. No more "Why do you want to work here?" torture.</p>
            </div>
          </div>
          <div class="card bg-base-100 shadow-xl card-glow">
            <div class="card-body">
              <div class="flex items-center gap-4 mb-4">
                <div class="badge badge-accent badge-lg">📄</div>
                <h3 class="card-title text-xl">Dynamic Resume Updates</h3>
              </div>
              <p>Automatically tailors your resume for each job. Highlights relevant skills. Optimizes for ATS systems.</p>
            </div>
          </div>
        </div>
        <!-- Right mockup -->
        <div class="mockup-browser bg-base-200 shadow-2xl">
          <div class="mockup-browser-toolbar"><div class="input">linkedin.com/jobs</div></div>
          <div class="bg-base-100 px-6 py-8">
            <div class="space-y-4">
              <div class="flex items-center gap-3">
                <div class="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                <span class="text-sm">Bot active - Scanning jobs...</span>
              </div>
              <div class="progress progress-primary w-full"></div>
              <div class="text-xs space-y-1 opacity-70">
                <p>✓ Applied to Software Engineer @ TechCorp</p>
                <p>✓ Applied to Full Stack Developer @ StartupXYZ</p>
                <p>✓ Applied to Backend Engineer @ BigTech</p>
                <p>⏳ Answering questions for Frontend Role...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>