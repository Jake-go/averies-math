<template>
  <Quiz
    quiz-type="Multiplication"
    operator-symbol="×"
    operation="multiplication"
    :difficulty-ranges="{
      easy: 12,
      medium: 25,
      hard: 50,
      extra_hard: 100
    }"
  />
</template>

<script>
import Quiz from '../components/Quiz.vue'

export default {
  name: 'Multiplication',
  components: {
    Quiz
  }
}
</script>
