<script setup lang="ts">
import ParticlesBackground from "@/components/ui/ParticlesBackground.vue"
import Spotlight from "@/components/ui/Spotlight.vue"
import Button from "@/components/ui/Button.vue"
</script>

<template>
  <div class="home">

    <!-- Backgrounds -->
    <ParticlesBackground />
    <Spotlight />

    <!-- HERO -->
    <section class="hero">
      <div class="hero-inner">

        <h1 class="hero-title">
          Boost your skills
          <span class="gradient">with stunning courses.</span>
        </h1>

        <p class="hero-subtitle">
          Master modern development with interactive lessons,
          real-world projects and high-quality content crafted by an expert.
        </p>

        <div class="hero-actions">
          <Button variant="primary" size="lg" @click="$router.push('/register')">
            Start Learning →
          </Button>

          <Button variant="ghost" size="lg" @click="$router.push('/courses')">
            Browse Courses
          </Button>
        </div>

        <!-- glassmorphism panel -->
        <div class="glass-panel">
          <p>✨ 200+ students already learning with us</p>
          <p>🚀 Become the best version of yourself</p>
        </div>

      </div>
    </section>

    <!-- SECTION WOW 2 -->
    <section class="features">
      <div class="features-grid">

        <div class="feature-card">
          <h3>⚡ Interactive learning</h3>
          <p>Experience dynamic visuals & modern lessons built for 2026.</p>
        </div>

        <div class="feature-card">
          <h3>🧠 Real-world expertise</h3>
          <p>Courses designed by an actual instructor & developer.</p>
        </div>

        <div class="feature-card">
          <h3>🎨 Modern design</h3>
          <p>Dark mode, animations, particles: everything feels premium.</p>
        </div>

        <div class="feature-card">
          <h3>🌙 Dark / Light perfect</h3>
          <p>Your learning experience stays beautiful in every theme.</p>
        </div>

      </div>
    </section>

  </div>
</template>

<style scoped>
/* ===========================
   HERO
=========================== */
.hero {
  padding-top: 160px;
  padding-bottom: 120px;
  text-align: center;
  position: relative;
}

.hero-inner {
  max-width: 900px;
  margin: auto;
  padding: 0 20px;
}

.hero-title {
  font-size: 56px;
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 18px;
}

.gradient {
  background: linear-gradient(90deg, #06b6d4, #22d3ee);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-subtitle {
  color: var(--text-muted);
  font-size: 20px;
  max-width: 720px;
  margin: 0 auto 32px;
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: 18px;
  margin-bottom: 40px;
}

/* ===========================
   GLASS PANEL
=========================== */
.glass-panel {
  margin: 0 auto;
  max-width: 450px;

  padding: 18px 24px;
  border-radius: 16px;

  color: var(--text);
  font-size: 15px;
  line-height: 1.5;

  backdrop-filter: blur(14px);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255,255,255,0.12);

  box-shadow: 0 4px 40px rgba(0,0,0,0.1);
}

/* Dark mode fix */
:global(html.dark) .glass-panel {
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255,255,255,0.06);
}

/* ===========================
   FEATURES SECTION
=========================== */
.features {
  padding: 80px 20px;
}

.features-grid {
  max-width: 1100px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 26px;
}

.feature-card {
  padding: 28px;
  border-radius: 16px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  transition: .25s ease;
}

.feature-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 14px 40px rgba(0,0,0,0.15);
}

@media (max-width: 900px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .features-grid {
    grid-template-columns: repeat(1, 1fr);
  }

  .hero-title {
    font-size: 40px;
  }
}
</style>
