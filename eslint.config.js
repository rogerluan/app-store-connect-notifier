const js = require("@eslint/js")
const stylistic = require("@stylistic/eslint-plugin")
const globals = require("globals")

module.exports = [
    {
        ignores: [".vendor/", "vendor/"],
    },
    js.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: 2020,
            sourceType: "commonjs",
            globals: {
                ...globals.node,
            },
        },
        plugins: {
            "@stylistic": stylistic,
        },
        rules: {
            "@stylistic/indent": ["error", 4],
            "@stylistic/linebreak-style": ["error", "unix"],
            "@stylistic/quotes": ["error", "double"],
            "@stylistic/semi": ["error", "never"],
            "@stylistic/brace-style": ["error", "1tbs"],
            "@stylistic/no-multi-spaces": ["error"],
            "@stylistic/block-spacing": ["error", "always"],
            "@stylistic/no-trailing-spaces": ["error"],
            "@stylistic/space-before-blocks": ["error", "always"],
            "@stylistic/space-before-function-paren": ["error", {
                anonymous: "never",
                named: "never",
                asyncArrow: "never",
                // Keep the ESLint core rule's behavior, which never checked catch clauses.
                catch: "ignore",
            }],
            "@stylistic/space-in-parens": ["error", "never"],
            "@stylistic/keyword-spacing": ["error"],
        },
    },
]
