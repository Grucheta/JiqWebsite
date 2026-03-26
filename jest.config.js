/** @type {import('jest').Config} */
const config = {
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: {
          jsx: "react-jsx",
        },
      },
    ],
  },
  moduleNameMapper: {
    // Handle @/ path alias
    "^@/(.*)$": "<rootDir>/src/$1",
    // Mock CSS imports
    "\\.(css|less|scss)$": "<rootDir>/__tests__/__mocks__/styleMock.ts",
  },
  setupFilesAfterEnv: ["<rootDir>/__tests__/setup.ts"],
  testPathIgnorePatterns: ["<rootDir>/node_modules/", "<rootDir>/.next/"],
  testMatch: ["**/__tests__/**/*.test.ts?(x)"],
};

module.exports = config;
