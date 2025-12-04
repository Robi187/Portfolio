<template>
  <header :class="['nav', { 'nav--detached': isDetached }]">
    <div class="nav-inner">
      <a href="#hero" class="nav-logo">
        <span class="nav-logo-mark">RC</span>
        <span class="nav-logo-text">Robin Chouker</span>
      </a>
      <nav class="nav-links">
        <a href="#hero">{{ $t('nav.home') }}</a>
        <a href="#about">{{ $t('nav.about') }}</a>
        <a href="#skills">{{ $t('nav.skills') }}</a>
        <a href="#education">{{ $t('nav.education') }}</a>
        <a href="#experience">{{ $t('nav.experience') }}</a>
        <a href="#contact">{{ $t('nav.contact') }}</a>
      </nav>
      <div class="nav-lang">
        <button
          type="button"
          :class="['lang-btn', currentLocale === 'en' && 'lang-btn--active']"
          @click="setLocale('en')"
        >
          {{ $t('lang.en') }}
        </button>
        <button
          type="button"
          :class="['lang-btn', currentLocale === 'de' && 'lang-btn--active']"
          @click="setLocale('de')"
        >
          {{ $t('lang.de') }}
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue';
import { useI18n } from 'vue-i18n';

const { locale } = useI18n();

const currentLocale = computed(() => locale.value);

const isDetached = ref(false);

function setLocale(code) {
  locale.value = code;
}

function handleScroll() {
  isDetached.value = window.scrollY > 40;
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>


