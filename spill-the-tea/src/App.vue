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

* Styling for the Post Cards to make them pop against the dark background */
.post-card {
  background-color: var(--palette-1);
  color: var(--palette-6);
  border: 2px solid var(--palette-5);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  text-align: left;
}

.post-header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
  color: var(--palette-3);
}

.post-image {
  width: 100%;
  max-height: 400px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.post-content {
  margin-bottom: 1rem;
}

.post-footer {
  display: flex;
  align-items: center;
  gap: 12px;
  border-top: 1px solid var(--palette-2);
  padding-top: 0.75rem;
}

/* Styling for the Like Button */
.like-btn {
  background-color: var(--palette-4);
  color: var(--palette-1);
  border: none;
  border-radius: 15px;
  padding: 6px 16px;
  font-size: 0.9rem;
  transition: background-color 0.2s;
}

.like-btn:hover {
  background-color: var(--palette-5);
}

.like-count {
  font-size: 0.9rem;
  color: var(--palette-3);
  font-weight: bold;
}

/* Styling for the Reset Likes Button */
.reset-container {
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
  margin-bottom: 1rem;
}

.reset-btn {
  background-color: var(--palette-2);
  color: var(--palette-6);
  padding: 10px 24px;
  border: 2px solid var(--palette-6);
  border-radius: 25px;
  font-weight: bold;
  font-size: 1rem;
  transition: all 0.2s ease;
}

.reset-btn:hover {
  background-color: var(--palette-1);
  transform: scale(1.05);
}
</style>