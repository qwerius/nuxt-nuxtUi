// eslint.config.mjs
// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  overrideConfig: {
    rules: {
      // Matikan semua stylistic Nuxt default
      'comma-dangle': 'off',
      'quotes': 'off',
      'semi': 'off',
      'brace-style': 'off',
      'object-curly-spacing': 'off',
      'max-len': 'off',

      // Error penting tetap aktif
      'no-unused-vars': 'warn',
      'no-undef': 'error',
      'no-console': 'off',
      'no-trailing-spaces': 'warn',
    },
  },
})
