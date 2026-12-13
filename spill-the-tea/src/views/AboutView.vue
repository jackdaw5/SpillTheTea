<template>
  <div class="about-container">
    <div class="about-card">
      <h2>Contact Us</h2>
      
      <p class="intro">
        Welcome to <strong>SpillTheTea</strong>! We are a community dedicated to sharing the latest gossip, thoughts, and stories. 
      </p>

      <div class="contact-info">
        <h3>Get in Touch</h3>
        
        <p><strong>Address:</strong> University of Tartu, Narva mnt 18, Tartu, Estonia</p>
      </div>

      <div class="socials">
        <h3>Follow Us</h3>
        <p><strong>Instagram:</strong> @spillthetea_app</p>
        <p><strong>Twitter:</strong> @spillthetea</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutView'
}
</script>

<style scoped>

.about-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  width: 100%;
  padding: 20px;
  background-color: transparent;
}


.about-card {
  max-width: 420px;
  width: 100%;
  background-color: #4e3f39;
  color: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  text-align: left;
}

h2 {
  text-align: center;
  margin-bottom: 25px;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: white;
}

.intro {
  font-size: 1em;
  line-height: 1.6;
  margin-bottom: 30px;
  text-align: center;
  color: white;
}

h3 {
  border-bottom: 1px solid #7a6a63;
  padding-bottom: 5px;
  margin-top: 25px;
  margin-bottom: 15px;
  color: #e0e0e0;
  text-transform: uppercase;
  font-size: 0.8em;
  letter-spacing: 1px;
}

.contact-info p, 
.socials p {
  margin: 10px 0;
  font-size: 0.95em;
  line-height: 1.5;
  color: white;
}

strong {
  color: #ffcc00; /* Matches the yellow highlight for readability */
}
</style>