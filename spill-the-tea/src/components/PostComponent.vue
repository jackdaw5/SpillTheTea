<template>
  <router-link :to="'/api/apost/' + post.id" class="post-link">
    <div class="post-card">
      <div class="post-header">
        <h3 class="post-title">{{ post.title }}</h3>
        <span class="date">{{ formattedDate }}</span>
      </div>
      <p class="post-content">{{ post.body }}</p>
    </div>
  </router-link>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  post: { type: Object, required: true }
})

const formattedDate = computed(() =>
  new Date(props.post.created_at).toLocaleDateString()
)
</script>

<style scoped>

.post-card {
  background-color: var(--palette-1);
  color: var(--palette-6);
  border: 2px solid var(--palette-5);
  border-radius: 8px;
  padding: 15px;
  margin-top: 10px;
}

.post-header {
  display: flex;
  justify-content: space-between; 
  align-items: center;
  margin-bottom: 10px;
}

.post-title {
  margin: 0;
  font-size: 1.1rem;
  color: var(--palette-5);
}

.date {
  font-size: 0.85rem;
  color: var(--palette-4);
}

.post-image {
  width: 100%;
  max-height: 400px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 10px;
}

.post-content {
  margin-bottom: 15px;
  font-size: 1rem;
}

.post-footer {
  display: flex;
  align-items: center;
  gap: 12px;
  border-top: 1px solid var(--palette-2);
  padding-top: 10px;
}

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
</style>