'use strict';

const fs = require('fs');
const path = require('path');
const {FlatCompat} = require('@eslint/eslintrc');

const compat = new FlatCompat({
  baseDirectory: __dirname
});

const legacyConfig = JSON.parse(fs.readFileSync(path.join(__dirname, '.eslintrc'), 'utf8'));

module.exports = [
  {
    ignores: ['node_modules/**']
  },
  ...compat.config(legacyConfig)
];
