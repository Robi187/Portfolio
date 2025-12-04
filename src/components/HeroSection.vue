<template>
  <section id="hero" class="section hero">
    <div class="hero-content">
      <div class="hero-text">
        <h1 class="hero-title">
          <span class="hero-name">{{ $t('hero.name') }}</span>
        </h1>
        <p class="hero-role">
          {{ $t('hero.role') }}
        </p>
        <p class="hero-subtitle">
          {{ $t('hero.subtitle') }}
        </p>
        <div class="hero-social">
          <a
            href="https://github.com/RobinChouker"
            class="hero-social-icon hero-social-icon--github"
            target="_blank"
            rel="noopener noreferrer"
          >
            GH
          </a>
          <a
            href="https://www.linkedin.com"
            class="hero-social-icon hero-social-icon--linkedin"
            target="_blank"
            rel="noopener noreferrer"
          >
            in
          </a>
        </div>
        <div class="hero-actions">
          <a href="#contact" class="btn btn-primary">
            {{ $t('hero.ctaPrimary') }}
          </a>
          <a href="#experience" class="btn btn-ghost hero-btn-secondary">
            {{ $t('hero.ctaSecondary') }}
          </a>
        </div>
      </div>
      <div class="hero-avatar-wrapper">
        <div class="hero-avatar">
          <img
            class="hero-photo"
            :src="heroImage"
            alt="Portrait of Robin Chouker"
          />
        </div>
        <p class="hero-avatar-caption">
          Web Developer
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import heroImage from '../images/Chouker_real.png';
</script>


