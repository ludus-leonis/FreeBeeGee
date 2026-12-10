import globals from 'globals'

import eslintStandardJs from './eslint.config-standardjs.mjs'
import * as eslintImport from 'eslint-plugin-import-x'
import * as eslintJsdoc from 'eslint-plugin-jsdoc'

export default [
  eslintJsdoc.configs['flat/recommended'],
  eslintImport.flatConfigs.recommended,
  {
    plugins: {
      ...eslintStandardJs[0].plugins
    },

    languageOptions: {
      globals: {
        ...globals.browser
      },

      ecmaVersion: 'latest',
      sourceType: 'module',

      parserOptions: {
        allowImportExportEverywhere: true
      }
    },

    settings: {
      'import-x/extensions': ['.js', '.mjs', '.cjs']
    },

    rules: {
      ...eslintStandardJs[0].rules,
      'import-x/named': 2,
      'import-x/no-named-as-default-member': 2,
      'import-x/no-self-import': 2,
      'jsdoc/no-multi-asterisks': 2,
      'jsdoc/no-undefined-types': 2,

      'jsdoc/tag-lines': [2, 'any', {
        startLines: 1
      }],

      'jsdoc/require-jsdoc': 2,
      'jsdoc/require-param': 2,
      'jsdoc/require-param-description': 2,
      'jsdoc/require-param-name': 2,
      'jsdoc/require-param-type': 2,
      'jsdoc/require-property': 2,
      'jsdoc/require-property-description': 2,
      'jsdoc/require-property-name': 2,
      'jsdoc/require-property-type': 2,
      'jsdoc/require-returns': 2,
      'jsdoc/require-returns-check': 2,
      'jsdoc/require-returns-description': 2,
      'jsdoc/require-returns-type': 2,
      'jsdoc/require-throws': 2,
      'jsdoc/require-yields': 2,
      'jsdoc/require-yields-check': 2,

      'jsdoc/reject-function-type': 'off',
      'jsdoc/reject-any-type': 'off'
    }
  }
]
