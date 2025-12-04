<template>
  <section id="contact" class="section">
    <div class="section-header">
      <h2>{{ $t('contact.title') }}</h2>
      <span class="section-pill">Get in touch</span>
    </div>
    <p class="section-text">
      {{ $t('contact.subtitle') }}
    </p>
    <form class="contact-form" @submit.prevent="onSubmit">
      <div class="form-row">
        <label class="form-label" for="name">
          {{ $t('contact.name') }}
        </label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          class="form-input"
          :class="{ 'form-input--error': v$.name.$error }"
        />
        <p v-if="v$.name.$error" class="form-error">
          {{ $t('contact.errors.required') }}
        </p>
      </div>

      <div class="form-row">
        <label class="form-label" for="email">
          {{ $t('contact.email') }}
        </label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          class="form-input"
          :class="{ 'form-input--error': v$.email.$error }"
        />
        <p v-if="v$.email.required.$invalid" class="form-error">
          {{ $t('contact.errors.required') }}
        </p>
        <p v-else-if="v$.email.email.$invalid" class="form-error">
          {{ $t('contact.errors.email') }}
        </p>
      </div>

      <div class="form-row">
        <label class="form-label" for="message">
          {{ $t('contact.message') }}
        </label>
        <textarea
          id="message"
          v-model="form.message"
          rows="4"
          class="form-input form-textarea"
          :class="{ 'form-input--error': v$.message.$error }"
        ></textarea>
        <p v-if="v$.message.required.$invalid" class="form-error">
          {{ $t('contact.errors.required') }}
        </p>
        <p v-else-if="v$.message.minLength.$invalid" class="form-error">
          {{ $t('contact.errors.minMessage') }}
        </p>
      </div>

      <button type="submit" class="btn btn-primary">
        {{ $t('contact.submit') }}
      </button>

      <p v-if="submitted" class="form-success">
        {{ $t('contact.success') }}
      </p>
    </form>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue';
import useVuelidate from '@vuelidate/core';
import { required, email, minLength } from '@vuelidate/validators';

const form = reactive({
  name: '',
  email: '',
  message: '',
});

const rules = {
  name: { required },
  email: { required, email },
  message: { required, minLength: minLength(10) },
};

const submitted = ref(false);

const v$ = useVuelidate(rules, form);

async function onSubmit() {
  submitted.value = false;
  const isValid = await v$.value.$validate();
  if (!isValid) {   
    return;
  }
  // In a real app, you would send the form to a backend here.
  submitted.value = true;
}
</script>


