<template>
  <div class="col">
    <div
      :class="['card', cardClass]"
    >
      <div class="card-body">
        <h5 class="card-title">Question {{ questionNumber }}</h5>
        <div class="input-group">
          <span class="input-group-text">
            {{ problem.num1 }} {{ operatorSymbol }} {{ problem.num2 }} =
          </span>
          <input
            type="number"
            min="0"
            class="form-control"
            v-model.number="userAnswer"
            :disabled="isChecked"
            required
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'QuestionCard',
  props: {
    questionNumber: {
      type: Number,
      required: true
    },
    problem: {
      type: Object,
      required: true
    },
    operatorSymbol: {
      type: String,
      required: true
    },
    isChecked: {
      type: Boolean,
      default: false
    },
    isCorrect: {
      type: Boolean,
      default: null
    }
  },
  data() {
    return {
      userAnswer: null
    }
  },
  computed: {
    cardClass() {
      if (this.isChecked) {
        return this.isCorrect ? 'text-white bg-success' : 'text-white bg-danger'
      }
      return ''
    }
  },
  watch: {
    userAnswer(newValue) {
      this.$emit('answer-changed', newValue)
    },
    isChecked(newValue) {
      if (!newValue) {
        this.userAnswer = null
      }
    }
  },
  emits: ['answer-changed']
}
</script>
