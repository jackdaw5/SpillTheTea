<template>
  <div class="app-shell">
    <HeaderComponent />

    <main class="page-content">
      <router-view />
    </main>

    <FooterComponent />
  </div>
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'

export default {
  name: 'App',
  components: {
    HeaderComponent,
    FooterComponent
  }
}
</script>

<style>
:root {
  --palette-1: #c8c3c0;
  --palette-2: #b8b1b0;
  --palette-3: #716664;
  --palette-4: #5d504d;
  --palette-5: #4e3f39;
  --palette-6: #3b2d2a;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  min-height: 100vh;
  background-color: var(--palette-4);
  color: var(--palette-1);
  font-family: Arial, Helvetica, sans-serif;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

button,
input,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 1rem;
}

.page-content {
  flex: 1;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  background-color: var(--palette-3);
  border: 7px solid var(--palette-6);
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.page-content h2 {
  color: var(--palette-1);
  text-align: center;
}

@media (max-width: 768px) {
  .app-shell {
    padding: 0.5rem;
  }

  .page-content {
    padding: 1rem;
  }
}
</style>