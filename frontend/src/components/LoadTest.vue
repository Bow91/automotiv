<script setup lang="ts">
import { ref, computed } from 'vue'

interface TestResults {
  sent: number
  successful: number
  errors: number
  duration: number
  averageTime: number
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const requestsCount = ref(100)
const delayMs = ref(10)
const isTesting = ref(false)
const results = ref<TestResults|null>(null)
const currentSent = ref(0)

const progress = computed(() => {
  return Math.round((currentSent.value / requestsCount.value) * 100)
})

const startTest = async () => {
  isTesting.value = true
  currentSent.value = 0
  results.value = null

  const startTime = performance.now()
  let successful = 0
  let errors = 0

  for (let i = 0; i < requestsCount.value; i++) {
    try {
      const response = await fetch(`${API_URL}/items?limit=5`)
      if (response.ok) {
        successful++
      } else {
        errors++
      }
    } catch (error) {
      errors++
    }

    currentSent.value = i + 1

    if (delayMs.value > 0) {
      await new Promise(resolve => setTimeout(resolve, delayMs.value))
    }
  }

  const duration = Math.round(performance.now() - startTime)

  results.value = {
    sent: requestsCount.value,
    successful,
    errors,
    duration,
    averageTime: duration / requestsCount.value
  }

  isTesting.value = false
}
</script>

<template>
  <div class="load-test">
    <h2>Нагрузочное тестирование API</h2>
    
    <div class="controls">
      <div class="input-group">
        <label>Количество запросов:</label>
        <input v-model.number="requestsCount" type="number" min="1" max="10000">
      </div>
      
      <div class="input-group">
        <label>Задержка между запросами (мс):</label>
        <input v-model.number="delayMs" type="number" min="0" max="5000">
      </div>
      
      <button @click="startTest" :disabled="isTesting">
        {{ isTesting ? 'Тестирование...' : 'Старт нагрузочного теста' }}
      </button>
    </div>

    <div class="results" v-if="results">
      <h3>Результаты тестирования</h3>
      <div class="stats">
        <div>Отправлено запросов: {{ results.sent }}</div>
        <div>Успешных: {{ results.successful }}</div>
        <div>Ошибок: {{ results.errors }}</div>
        <div>Время выполнения: {{ results.duration }} мс</div>
        <div>Среднее время: {{ results.averageTime }} мс</div>
      </div>
    </div>

    <div class="progress" v-if="isTesting">
      <div>Прогресс: {{ progress }}%</div>
      <div>Отправлено: {{ currentSent }}/{{ requestsCount }}</div>
    </div>
  </div>
</template>

<style scoped>
.load-test {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.controls {
  margin-bottom: 20px;
}

.input-group {
  margin-bottom: 10px;
}

.input-group label {
  display: block;
  margin-bottom: 5px;
}

.input-group input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  background: #007bff;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:disabled {
  background: #6c757d;
  cursor: not-allowed;
}

.stats {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 4px;
}

.progress {
  margin-top: 20px;
  padding: 10px;
  background: #e9ecef;
  border-radius: 4px;
}
</style>