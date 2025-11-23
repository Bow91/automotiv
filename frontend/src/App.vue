<script setup lang="ts">
import LoadTest from '@/components/LoadTest.vue'
</script>

<template>
  <div id="app">
    <header class="app-header">
      <h1>Load Test App</h1>
      <p>Нагрузочное тестирование API /items</p>
    </header>
    
    <main class="app-main">
      <LoadTest />
    </main>
    
    <footer class="app-footer">
      <p>Backend: http://localhost:3000</p>
    </footer>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f5f5f5;
  color: #333;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: #2c3e50;
  color: white;
  padding: 2rem;
  text-align: center;
}

.app-header h1 {
  margin-bottom: 0.5rem;
}

.app-header p {
  opacity: 0.8;
}

.app-main {
  flex: 1;
  padding: 2rem;
}

.app-footer {
  background: #34495e;
  color: white;
  padding: 1rem;
  text-align: center;
}
</style>