<template>
  <header class="site-header">
    <h1>SpillTheTea</h1>
    <nav>
      <ul>
        <li><router-link class="nav-link" to="/">Home</router-link></li>
        <li><router-link class="nav-link" to="/addpost">Add post</router-link></li>
        <li><router-link class="nav-link" to="/login">Login</router-link></li>
        <li><router-link class="nav-link" to="/signup">Signup</router-link></li>
        <li><router-link class="nav-link" to="/about">About</router-link></li>
      </ul>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'HeaderComponent'
}
</script>

<style scoped>
.site-header {
  background-color: var(--palette-5);
  border: 7px solid var(--palette-4);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 2rem;
}

.site-header h1 {
  font-size: 1.5rem;
  color: var(--palette-1);
}

.site-header nav ul {
  display: flex;
  gap: 1rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-link {
  font-size: 1.1rem;
  padding: 0.5rem 0.85rem;
  border-radius: 6px;
  color: var(--palette-1);
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.nav-link:hover,
.nav-link.router-link-exact-active {
  background-color: var(--palette-2);
  color: var(--palette-6);
}
</style>