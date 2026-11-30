const nextConfig = require('eslint-config-next/core-web-vitals');
const prettierConfig = require('eslint-config-prettier');

module.exports = [
  {
    ignores: ['.next/', 'node_modules/', 'coverage/', 'cypress/screenshots/', 'cypress/videos/'],
  },
  ...nextConfig,
  prettierConfig,
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      'no-console': 'warn',
      eqeqeq: 'error',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
    },
  },
];
