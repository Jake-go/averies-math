<template>
  <div>
    <div class="container mt-3">
      <h1>Averie's {{ quizType }}</h1>
    </div>
    <div class="container">
      <p class="lead">
        Answer all the questions and then click Check Answers. Remember to use a
        pen and paper if you get stuck. Good luck!
      </p>
    </div>

    <DifficultySelector v-model="currentDifficulty" @update:modelValue="regenerateQuestions" />

    <div class="container mt-3">
      <form @submit.prevent="checkAnswers">
        <div class="mb-3 row row-cols-1 row-cols-md-2 g-4">
          <QuestionCard
            v-for="(problem, index) in problems"
            :key="index"
            :question-number="index + 1"
            :problem="problem"
            :operator-symbol="operatorSymbol"
            :is-checked="hasChecked"
            :is-correct="userAnswers[index] === problem.answer"
            @answer-changed="updateAnswer(index, $event)"
          />
        </div>
        <button type="submit" class="btn btn-primary mt-3">Check Answers</button>
      </form>

      <QuizResults :score="score" :total="problems.length" />
    </div>
  </div>
</template>

<script>
import DifficultySelector from './DifficultySelector.vue'
import QuestionCard from './QuestionCard.vue'
import QuizResults from './QuizResults.vue'

export default {
  name: 'Quiz',
  components: {
    DifficultySelector,
    QuestionCard,
    QuizResults
  },
  props: {
    quizType: {
      type: String,
      required: true
    },
    operatorSymbol: {
      type: String,
      required: true
    },
    operation: {
      type: String,
      required: true,
      validator: (value) => ['addition', 'subtraction', 'multiplication', 'division'].includes(value)
    },
    difficultyRanges: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      currentDifficulty: 'Easy',
      problems: [],
      userAnswers: [],
      hasChecked: false,
      score: null
    }
  },
  mounted() {
    this.generateQuestions()
  },
  methods: {
    getDifficultyRange(difficulty) {
      const normalizedDifficulty = difficulty.toLowerCase().replace(' ', '_')
      return this.difficultyRanges[normalizedDifficulty] || 10
    },
    generateProblem(difficulty) {
      const range = this.getDifficultyRange(difficulty)
      let num1 = Math.floor(Math.random() * range) + 1
      let num2 = Math.floor(Math.random() * range) + 1
      let answer

      switch (this.operation) {
        case 'addition':
          answer = num1 + num2
          break
        case 'subtraction':
          // Ensure larger number comes first
          num1 = Math.max(num1, num2)
          num2 = Math.min(num1, num2)
          answer = num1 - num2
          break
        case 'multiplication':
          answer = num1 * num2
          break
        case 'division':
          // Ensure clean division
          answer = num1
          num1 = num1 * num2
          break
      }

      return { num1, num2, answer }
    },
    generateQuestions() {
      this.problems = []
      for (let i = 0; i < 10; i++) {
        this.problems.push(this.generateProblem(this.currentDifficulty))
      }
      this.userAnswers = new Array(10).fill(null)
      this.hasChecked = false
      this.score = null
    },
    regenerateQuestions() {
      this.generateQuestions()
    },
    updateAnswer(index, value) {
      this.userAnswers[index] = value
    },
    checkAnswers() {
      this.hasChecked = true
      this.score = this.userAnswers.reduce((acc, answer, index) => {
        return answer === this.problems[index].answer ? acc + 1 : acc
      }, 0)

      // Scroll to bottom to show results
      this.$nextTick(() => {
        window.scrollTo(0, document.body.scrollHeight)
      })
    }
  }
}
</script>
