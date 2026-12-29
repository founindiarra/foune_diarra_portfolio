import { isApiConfigured, postJson } from './http'

/** Faux tant que le backend n'est pas relié : le formulaire l'indique alors au visiteur. */
export const canSendMessages = isApiConfigured

/** La route `/messages` est provisoire : à ajuster avec le backend Express. */
export function sendMessage(message) {
  return postJson('/messages', message)
}
