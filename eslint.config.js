import neostandard from 'neostandard';
import prettier from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';

export default [
  { ignores: ['examples/**', 'tools/**', 'docs/**', '.claude/worktrees/**'] },
  ...neostandard({ env: ['node'], noStyle: true }),
  prettier,
  {
    plugins: { prettier: prettierPlugin }
  }
];
