<template>
  <div id="menu">
    <div id="menu-items">
      <router-link to="/" class="menu-item">Home</router-link>
      <router-link to="/subtraction" class="menu-item">Subtraction</router-link>
      <router-link to="/addition" class="menu-item">Addition</router-link>
      <router-link to="/division" class="menu-item">Division</router-link>
      <router-link to="/multiplication" class="menu-item">Multiplication</router-link>
    </div>
    <div id="menu-background-pattern"></div>
    <div id="menu-background-image"></div>
  </div>
</template>

<script>
export default {
  name: 'Home',
  mounted() {
    const menu = document.getElementById('menu')
    const items = document.getElementsByClassName('menu-item')

    Array.from(items).forEach((item, index) => {
      item.onmouseover = () => {
        menu.dataset.activeIndex = index
      }
    })
  }
}
</script>
