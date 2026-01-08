<template>
  <div class="container mt-3 mb-3">
    <h2 class="mt-3 mb-3">Difficulty:</h2>
    <div class="dropdown">
      <button
        class="btn btn-primary dropdown-toggle"
        type="button"
        id="dropdownMenuButton"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {{ selectedDifficulty || 'Select' }}
      </button>
      <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton">
        <li>
          <a
            class="dropdown-item"
            href="#"
            @click.prevent="selectDifficulty('Easy')"
          >
            Easy
          </a>
        </li>
        <li>
          <a
            class="dropdown-item"
            href="#"
            @click.prevent="selectDifficulty('Medium')"
          >
            Medium
          </a>
        </li>
        <li>
          <a
            class="dropdown-item"
            href="#"
            @click.prevent="selectDifficulty('Hard')"
          >
            Hard
          </a>
        </li>
        <li>
          <a
            class="dropdown-item"
            href="#"
            @click.prevent="selectDifficulty('Extra Hard')"
          >
            Extra Hard
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DifficultySelector',
  props: {
    modelValue: {
      type: String,
      default: 'Easy'
    }
  },
  emits: ['update:modelValue'],
  computed: {
    selectedDifficulty() {
      return this.modelValue
    }
  },
  methods: {
    selectDifficulty(difficulty) {
      this.$emit('update:modelValue', difficulty)
    }
  }
}
</script>
