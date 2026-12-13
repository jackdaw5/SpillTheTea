<template>
  <div class="home">
    <h2>Posts</h2>
  <div class="buttons">
    <button @click="Logout" class="logoutBtn">Logout</button>
  </div>
    
    <div class="posts-container">
      <!-- This loops through the posts and creates a PostComponent for each one -->
      <PostComponent 
        v-for="post in posts" 
        :key="post.id" 
        :post="post" 
      />
    </div>
   
  </div>
  <div class="buttons">
    <button @click="AddPost">Add post</button>
    <button @click="DeleteAll">Delete all</button>
  </div>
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
    AddPost() {
      this.$router.push("/addpost");
    },
    DeleteAll() {
      if (!confirm("Delete ALL posts? This cannot be undone.")) return;

        fetch("http://localhost:3000/api/posts", {
    method: "DELETE",
    credentials: "include",
    })
    .then((response) => {
      if (!response.ok) throw new Error("Delete failed");
      this.posts = [];
    })
    .catch((e) => console.log(e));
    this.$router.push("/");
    }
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

.logoutBtn {
  margin-top: 20px;
  margin-bottom: 20px;
}

.buttons {
  display: flex;
  gap: 12px;
  justify-content: center; 
}


</style>