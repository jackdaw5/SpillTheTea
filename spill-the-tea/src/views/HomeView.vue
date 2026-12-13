<template>
  <div class="home">
    <h2>Posts</h2>
    <div class="posts-container">
      <!-- This loops through the posts and creates a PostComponent for each one -->
      <PostComponent 
        v-for="post in posts" 
        :key="post.id" 
        :post="post" 
      />
    </div>
   
  </div>
  <button @click="Logout" class="center">Logout</button>
</template>

<script>
import PostComponent from '@/components/PostComponent.vue'

export default {
  name: "HomeView",
  components: { PostComponent },
  data() {
    return {
      posts: [],
    };
  },
  methods: {
    fetchPosts() {
      fetch(`http://localhost:3000/api/posts/`)
        .then((response) => response.json())
        .then((data) => (this.posts = data))
        .catch((err) => console.log(err.message));
    },
    Logout() {
  fetch("http://localhost:3000/auth/logout", {
        credentials: "include",
      })
        .then(() => {
          this.$router.push("/login");
        })
        .catch((e) => console.log(e));
    },
  },
  mounted() {
    this.fetchPosts();
    console.log("mounted");
  },
};
</script>


<style lang="css" scoped>

button {
  border: 0;
  padding: 10px 20px;
  margin-top: 20px;
  border-radius: 20px;
  background-color: var(--palette-2);
  color: var(--palette-6);
  font-weight: bold;
  transition: background-color 0.2s ease;
}


</style>