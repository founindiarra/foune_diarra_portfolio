<script setup>
/**
 * Présente une capture dans un appareil dessiné en CSS.
 * Le parent doit être un conteneur de taille connue (`container-type: size`) :
 * les dimensions sont en cqw/cqh pour que l'appareil reste toujours visible en entier.
 */
defineProps({
  /** { src, alt, device } ; `device` vaut 'desktop', 'tablet' ou 'phone'. */
  image: { type: Object, required: true },
  eager: { type: Boolean, default: false },
})
</script>

<template>
  <div :class="image.device">
    <div class="body">
      <img
        :src="image.src"
        :alt="image.alt"
        :loading="eager ? 'eager' : 'lazy'"
        class="screen"
      />
    </div>
    <div v-if="image.device === 'desktop'" class="base" aria-hidden="true"></div>
  </div>
</template>

<style scoped>
.body {
  background: #0c0c10;
  border: 1px solid #6f6c7d;
  box-shadow: 0 1rem 2rem rgb(0 0 0 / 0.35);
}

.screen {
  display: block;
  object-fit: cover;
  object-position: top;
}

/* Ordinateur : --w est la largeur totale, socle compris. */
.desktop {
  --w: min(100cqw, 172cqh);
  width: var(--w);
}

.desktop .body {
  width: 86%;
  margin-inline: auto;
  padding: calc(var(--w) * 0.014) calc(var(--w) * 0.014) calc(var(--w) * 0.02);
  border-bottom: 0;
  border-radius: calc(var(--w) * 0.025) calc(var(--w) * 0.025) 0 0;
}

.desktop .screen {
  width: 100%;
  aspect-ratio: 1267 / 739;
  border-radius: calc(var(--w) * 0.008);
}

.base {
  position: relative;
  height: calc(var(--w) * 0.026);
  background: linear-gradient(#d9d7e2, #8d8a9b);
  border-radius: calc(var(--w) * 0.004) calc(var(--w) * 0.004) calc(var(--w) * 0.03) calc(var(--w) * 0.03);
}

/* Encoche du socle */
.base::after {
  content: '';
  position: absolute;
  inset: 0 42% 55%;
  background: #77748a;
  border-radius: 0 0 calc(var(--w) * 0.01) calc(var(--w) * 0.01);
}

.tablet .body {
  padding: 4.5cqh 3cqh;
  border-radius: 6cqh;
}

.tablet .screen {
  height: min(89cqh, 100cqw);
  aspect-ratio: auto 553 / 652;
  border-radius: 1.5cqh;
}

.phone .body {
  padding: 1.8cqh;
  border-radius: 9cqh;
}

.phone .screen {
  height: 95cqh;
  aspect-ratio: auto 382 / 704;
  border-radius: 7.2cqh;
}
</style>
