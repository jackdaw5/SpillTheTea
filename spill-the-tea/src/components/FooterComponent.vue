<template>
  <footer class="site-footer">
    <p class="footer-brand">SpillTheTea - All rights  super duper reserved.</p>
    <p class="footer-info">University of Tartu</p>
  </footer>
</template>

<script>
export default {
  name: 'FooterComponent'
}
</script>

<style scoped>
.site-footer {
  background-color: var(--palette-5);
  border: 7px solid var(--palette-4);
  padding: 1rem 1.5rem;
  text-align: center;
}

.footer-brand {
  font-weight: 700;
  color: var(--palette-1);
  margin-bottom: 0.25rem;
}

.footer-info {
  font-size: 0.85rem;
  color: var(--palette-2);
}
</style>