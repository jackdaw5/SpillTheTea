<template>
  <div class="login">
    <div>
      <!-- skip signup password rules, let backend verify -->
      <form @submit.prevent="LogIn"> 
        <h2>Log In</h2>

        <label for="email">E-mail</label>
        <input
          id="email"
          type="email"
          name="email"
          required
          v-model="email"
          placeholder="name@address.com"
        />

        <label for="password">Password</label>
        <input
          id="password"
          type="password"
          name="password"
          required
          v-model="password"
          placeholder="mysecurepassword"
        />

        <!-- single backend error instead of password rule list -->
        <p v-if="error" class="error">{{ error }}</p>

        <div class="submit">
          <button type="submit">Log in</button>
          <span class="or-text">Or</span>
          <button type="button" @click="$router.push('/signup')">Sign up</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginView',

  data: function () {
    return {
      email: '',
      password: '',
      error: '',
    }
  },

  methods: {
    LogIn() {
      this.error = '' // clear old error on retry
      const data = {
        email: this.email,
        password: this.password,
      }

      fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // httpOnly jwt cookie
        body: JSON.stringify(data),
      })
        .then(async (response) => {
          const resData = await response.json()
          if (!response.ok) {
            // stop redirect and show backend 401 error
            this.error = resData.error || 'Login failed'
            return
          }
          console.log(resData)
          this.$router.push('/') // jwt cookie is set, router guard will now allow home
        })
        .catch((e) => {
          console.log(e)
          this.error = 'Could not connect to the server'
        })
    },
  },
}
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