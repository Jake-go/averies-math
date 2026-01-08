<template>
  <Quiz
    quiz-type="Subtraction"
    operator-symbol="-"
    operation="subtraction"
    :difficulty-ranges="{
      easy: 20,
      medium: 50,
      hard: 100,
      extra_hard: 500
    }"
  />
</template>

<script>
import Quiz from '../components/Quiz.vue'

export default {
  name: 'Subtraction',
  components: {
    Quiz
  }
}
</script>
