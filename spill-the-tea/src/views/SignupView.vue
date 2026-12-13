<template>
  <div class="signup">
    <div>
      <form @submit.prevent ="validateForm">
      <h2>Sign Up</h2>
      <label for="email">E-mail</label>
      <input type="email" required v-model="email" placeholder="name@address.com">
      <label for="password">Password</label>
      <input type="password" required v-model="password" placeholder="mysecurepassword">
      <ul v-if="errors.length">
      <li v-for="err in errors" :key="err" class="error">{{ err }}</li>
    </ul>
    <div class="submit">
        <button>Sign up </button>
    </div>
    </form>
  </div>
</div>
</template>
<script>
export default {
  name: 'SignupView',

  data: function() {return {
    email: '',
    password: '',
    errors: [],
  }},
  methods: {
   /* Validate password */
    validateForm(){
      const rules = [
        { test: /^.{8,15}$/,       msg: 'Must be 8-15 characters' },
        { test: /^[A-Z]/,          msg: 'Must begin with an uppercase letter (A-Z)' },
        { test: /(.*[a-z]){2}/,    msg: 'Must contain at least 2 lowercase letters (a-z)' },
        { test: /[0-9]/,           msg: 'Must contain a digit (0-9)' },
        { test: /_/,               msg: 'Must contain an underscore (_)' },
        { test: /^[A-Za-z0-9_]*$/, msg: 'Only A-Z, a-z, 0-9 and _ are allowed' },
      ]
      this.errors = rules
        .filter(rule => !rule.test.test(this.password))
        .map(rule => rule.msg)

      if (this.errors.length === 0) {
        this.SignUp()
      }
    },
    SignUp() {
      var data = {
        email: this.email,
        password: this.password
      };
      fetch("http://localhost:3000/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
          credentials: 'include',
          body: JSON.stringify(data),
      })
      .then(async (response) => {
        const resData = await response.json();
        if (!response.ok) {
          this.errors = [resData.error || "Signup failed"];
          return;
        }
        this.$router.push("/");
      })
      .catch((e) => {
        console.log(e);
        this.errors = ["Could not connect to the server"];
      });
    },
  }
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

input{
display: block;
padding: 10px 6px;
width: 100%;
box-sizing: border-box;
border: none;
border-bottom: 1px solid white;
}
input[type="checkbox"]{
    display: inline-block;
    width: 16px;
    margin:  0 10px 0 0;
    position: relative;
    top: 2px;
}
button{
border: 0;
padding: 10px 20px;
margin-top:  20px;
border-radius: 20px;
color: #3b2d2a;
background-color: #b8b1b0;
font-weight: bold;
}
h2, .submit{
    text-align: center;
}

ul {
  list-style-type: none;
}

.error {
  color: red;
  margin-top: 15px;
  text-align: center;
  font-size: 0.7em;
}

</style>