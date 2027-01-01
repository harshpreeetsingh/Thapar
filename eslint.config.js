import globals from 'globals'

export default [
  {ignores:['dist/**','docs/**','node_modules/**','build/**']},
  {
    files:['**/*.{js,mjs,jsx}'],
    languageOptions:{
      ecmaVersion:2024,
      sourceType:'module',
      parserOptions:{ecmaFeatures:{jsx:true}},
      globals:{...globals.browser,...globals.node}
    },
    rules:{
      'no-undef':'error',
      'no-unused-vars':['error',{argsIgnorePattern:'^_',caughtErrors:'none',varsIgnorePattern:'^React$'}],
      'no-unreachable':'error',
      'no-constant-condition':'error'
    }
  },
  {
    files:['**/*.cjs'],
    languageOptions:{
      ecmaVersion:2024,
      sourceType:'commonjs',
      globals:globals.node
    },
    rules:{
      'no-undef':'error',
      'no-unused-vars':['error',{argsIgnorePattern:'^_',caughtErrors:'none'}],
      'no-unreachable':'error'
    }
  }
]
