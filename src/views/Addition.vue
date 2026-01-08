<template>
  <Quiz
    quiz-type="Addition"
    operator-symbol="+"
    operation="addition"
    :difficulty-ranges="{
      easy: 25,
      medium: 100,
      hard: 500,
      extra_hard: 1000
    }"
  />
</template>

<script>
import Quiz from '../components/Quiz.vue'

export default {
  name: 'Addition',
  components: {
    Quiz
  }
}
</script>
