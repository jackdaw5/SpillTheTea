import { createStore } from 'vuex'
import postsData from '@/assets/posts.json' 

export default createStore({
  state: {
    // Load the posts from JSON and add a 'likes' property to each
    posts: postsData.map(post => ({
      ...post,
      likes: 0 
    }))
  },
  getters: {
    allPosts: (state) => state.posts
  },
  mutations: {
    // Increases like for a specific post by ID
    INCREMENT_LIKE(state, postId) {
      const post = state.posts.find(p => p.id === postId);
      if (post) {
        post.likes++;
      }
    },
    // Resets all likes back to 0
    RESET_LIKES(state) {
      state.posts.forEach(post => {
        post.likes = 0;
      });
    }
  },
  actions: {
    likePost({ commit }, postId) {
      commit('INCREMENT_LIKE', postId);
    },
    resetAllLikes({ commit }) {
      commit('RESET_LIKES');
    }
  },
  modules: {
  }
})