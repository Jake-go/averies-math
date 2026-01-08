<template>
  <div v-if="score !== null" :class="['alert', alertClass, 'mt-3']" role="alert">
    You got {{ score }} out of {{ total }} correct!
  </div>
</template>

<script>
export default {
  name: 'QuizResults',
  props: {
    score: {
      type: Number,
      default: null
    },
    total: {
      type: Number,
      default: 10
    }
  },
  computed: {
    alertClass() {
      if (this.score >= 7) {
        return 'alert-success'
      } else if (this.score >= 5) {
        return 'alert-warning'
      } else {
        return 'alert-danger'
      }
    }
  }
}
</script>
