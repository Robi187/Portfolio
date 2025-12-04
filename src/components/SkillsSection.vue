<template>
  <section id="skills" class="section">
    <div class="section-header">
      <h2>{{ $t('skills.title') }}</h2>
      <span class="section-pill">Tech Stack</span>
    </div>
    <p class="section-text">
      {{ $t('skills.subtitle') }}
    </p>
    <div class="skills-grid">
      <a
        v-for="skill in skillsList"
        :key="skill.label"
        class="skill-card"
        :href="skill.url"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          class="skill-icon"
          :src="skill.icon"
          :alt="skill.label"
          width="32"
          height="32"
        />
        <span class="skill-name">{{ skill.label }}</span>
      </a>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import htmlIcon from '../images/Icons/html.png';
import cssIcon from '../images/Icons/css.png';
import jsIcon from '../images/Icons/js.png';
import vueIcon from '../images/Icons/vue.png';
import nodeIcon from '../images/Icons/node.png';

const skillIcons = {
  HTML: htmlIcon,
  CSS: cssIcon,
  JavaScript: jsIcon,
  Vue: vueIcon,
  'Node.js': nodeIcon,
};

const skillLinks = {
  HTML: 'https://developer.mozilla.org/docs/Web/HTML',
  CSS: 'https://developer.mozilla.org/docs/Web/CSS',
  JavaScript: 'https://developer.mozilla.org/docs/Web/JavaScript',
  Vue: 'https://vuejs.org/',
  'Node.js': 'https://nodejs.org/',
};

const { tm } = useI18n();

const skillsList = computed(() => {
  const items = tm('skills.items');
  if (!Array.isArray(items)) {
    return [];
  }
  return items.map((label) => ({
    label,
    icon: skillIcons[label] ?? htmlIcon,
    url: skillLinks[label] ?? 'https://developer.mozilla.org/',
  }));
});
</script>


