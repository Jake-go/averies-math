<template>
  <Quiz
    quiz-type="Division"
    operator-symbol="÷"
    operation="division"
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
  name: 'Division',
  components: {
    Quiz
  }
}
</script>
