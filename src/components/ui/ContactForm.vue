<script setup>
import { nextTick, reactive, ref, useTemplateRef, watch } from 'vue'
import { Send } from 'lucide-vue-next'
import FormField from './FormField.vue'
import { canSendMessages, sendMessage } from '@/services/contactService'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const emptyForm = { name: '', email: '', subject: '', message: '' }
const form = reactive({ ...emptyForm })
const errors = reactive({ ...emptyForm })
/** idle, sending, sent, unavailable ou failed */
const status = ref('idle')
const formElement = useTemplateRef('formElement')

const statusMessages = {
  sent: 'Merci, votre message a bien été envoyé.',
  unavailable:
    "Votre message n'a pas été envoyé : l'envoi depuis ce formulaire n'est pas encore activé.",
  failed: "Votre message n'a pas pu être envoyé. Vérifiez votre connexion, puis réessayez.",
}

const rules = {
  name: (value) => (value ? '' : 'Indiquez votre nom complet.'),
  email: (value) => {
    if (!value) return 'Indiquez votre adresse e-mail.'
    return EMAIL_PATTERN.test(value) ? '' : 'Vérifiez cette adresse, par exemple nom@domaine.com.'
  },
  subject: (value) => (value ? '' : 'Indiquez le sujet de votre message.'),
  message: (value) => (value ? '' : 'Écrivez votre message.'),
}

function validate(field) {
  errors[field] = rules[field](form[field].trim())
}

// Une erreur affichée disparaît dès que le champ est corrigé.
for (const field of Object.keys(rules)) {
  watch(
    () => form[field],
    () => {
      if (errors[field]) validate(field)
    },
  )
}

async function submit() {
  if (status.value === 'sending') return
  status.value = 'idle'
  Object.keys(rules).forEach(validate)

  if (Object.values(errors).some(Boolean)) {
    await nextTick()
    formElement.value.querySelector('[aria-invalid="true"]')?.focus()
    return
  }

  if (!canSendMessages) {
    status.value = 'unavailable'
    return
  }

  status.value = 'sending'
  try {
    await sendMessage(
      Object.fromEntries(Object.entries(form).map(([field, value]) => [field, value.trim()])),
    )
    Object.assign(form, emptyForm)
    status.value = 'sent'
  } catch (error) {
    console.error(error)
    status.value = 'failed'
  }
}
</script>

<template>
  <form
    ref="formElement"
    novalidate
    class="rounded-2xl border border-line/60 bg-surface p-6 sm:p-10 short:p-7"
    @submit.prevent="submit"
  >
    <div class="grid gap-6 sm:grid-cols-2 short:gap-4">
      <FormField
        v-model="form.name"
        label="Nom complet"
        name="name"
        autocomplete="name"
        maxlength="120"
        required
        :error="errors.name"
      />
      <FormField
        v-model="form.email"
        label="Adresse e-mail"
        name="email"
        type="email"
        autocomplete="email"
        maxlength="190"
        required
        :error="errors.email"
      />
      <FormField
        v-model="form.subject"
        label="Sujet"
        name="subject"
        maxlength="150"
        required
        wide
        :error="errors.subject"
      />
      <FormField
        v-model="form.message"
        label="Message"
        name="message"
        maxlength="5000"
        required
        multiline
        wide
        :error="errors.message"
      />
    </div>

    <button
      type="submit"
      class="group mt-8 inline-flex short:mt-5 min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-action px-7 py-3 font-semibold text-white shadow-lg shadow-action/30 transition duration-200 hover:-translate-y-0.5 hover:bg-action-hover disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      :disabled="status === 'sending'"
    >
      <Send
        :size="18"
        aria-hidden="true"
        class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
      {{ status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message' }}
    </button>

    <p role="status" class="font-medium" :class="{ 'mt-6': statusMessages[status] }">
      {{ statusMessages[status] }}
    </p>
  </form>
</template>
