<template>
  <div class="form">
    <h3>Add a Post</h3>
    <label for="title">Title: </label>
    <input name="title" type="text" id="title" required v-model="post.title" />
    <label for="body">Body: </label>
    <input name="body" type="text" id="body" required v-model="post.body" />
    <label for="urllink">Url: </label>
    <input name="urllink"  type="text" id="urllink" required v-model="post.urllink"/>
    <button @click="addPost" class="addPost">Add Post</button>
  </div>
</template>

<script>
export default {
  name: "AddPost",
  data() {
    return {
      post: {
        title: "",
        body: "",
        urllink: "",
      },
    };
  },
  methods: {
    addPost() {
      var data = {
        title: this.post.title,
        body: this.post.body,
        urllink: this.post.urllink,
      };
      fetch("http://localhost:3000/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })
      .then((response) => {
        console.log(response.data);
        this.$router.push("/api/allposts");
      })
      .catch((e) => {
        console.log(e);
        console.log("error");
      });
    },
  },
};
</script>

<style scoped>
form {
  max-width: 420px;
  margin: 30px auto;
  text-align: left;
  padding: 40px;
  background-color: #4e3f39;
  border-color: black;
  border-radius: 10px;
}

label {
  display: inline-block;
  margin: 25px 0 15px;
  font-size: 0.8em;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: bold;
}

input {
  display: block;
  padding: 10px 6px;
  width: 100%;
  box-sizing: border-box;
  border: none;
  border-bottom: 1px solid white;
}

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

button:hover {
  background-color: var(--palette-1);
}

h2 {
  text-align: center;
}

.submit {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
}

.or-text {
  margin-top: 20px;
  font-size: 0.9em;
  font-weight: bold;
  color: var(--palette-2);
}

.error {
  color: red;
  margin-top: 15px;
  text-align: center;
  font-size: 0.7em;
}
</style>