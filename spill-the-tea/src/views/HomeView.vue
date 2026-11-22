<template>
  <div class="home">
    <h2>Posts</h2>
    
    <div class="posts-container">
      <!-- This loops through the posts and creates a PostComponent for each one -->
      <PostComponent 
        v-for="post in posts" 
        :key="post.id" 
        :postId="post.id" 
      />
    </div>

    <!-- Reset Button -->
    <div class="reset-container">
      <button @click="resetLikes" class="reset-btn">Reset likes</button>
    </div>

  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import PostComponent from '@/components/PostComponent.vue'

export default {
  name: 'HomeView',
  components: {
    PostComponent
  },
  computed: {
    // This automatically pulls the posts from the Vuex store
    ...mapState(['posts'])
  },
  methods: {
    // This automatically maps the reset action from the Vuex store
    ...mapActions(['resetAllLikes']),
    
    // We create a local method to call the action
    resetLikes() {
      this.resetAllLikes()
    }
  }
}
</script>

