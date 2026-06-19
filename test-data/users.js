const { getEnv } = require('../utils/env');

const password = getEnv('PASSWORD', 'secret_sauce');

const users = {
  standard: {
    username: getEnv('STANDARD_USER', 'standard_user'),
    password,
  },
  lockedOut: {
    username: getEnv('LOCKED_OUT_USER', 'locked_out_user'),
    password,
  },
  problem: {
    username: getEnv('PROBLEM_USER', 'problem_user'),
    password,
  },
  invalid: {
    username: 'invalid_user',
    password: 'invalid_password',
  },
};

module.exports = { users };
