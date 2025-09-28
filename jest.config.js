// jest.config.js

/**
 * Jest Configuration for CryptoSpaceWeb
 * Deluxe Edition – tuned for Next.js + React + Prisma + Tailwind
 *
 * Provides full-featured testing support across:
 * - React components (via @testing-library/react)
 * - Next.js pages, layouts, and API routes
 * - Utility functions in /lib
 * - Database mocking with Prisma
 * - CSS/Tailwind module mocks to avoid style crashes
 */

const nextJest = require("next/jest");

// Create Jest config that loads Next.js settings
const createJestConfig = nextJest({
  dir: "./", // Path to Next.js app
});

/** @type {import('jest').Config} */
const customJestConfig = {
  // Test environment (jsdom simulates the browser for React components)
  testEnvironment: "jsdom",

  // Paths Jest should scan for tests
  roots: [
    "<rootDir>/app",
    "<rootDir>/components",
    "<rootDir>/lib",
    "<rootDir>/hooks",
    "<rootDir>/__tests__",
  ],

  // File patterns Jest should recognize as tests
  testMatch: [
    "**/__tests__/**/*.(js|jsx)",
    "**/?(*.)+(spec|test).(js|jsx)",
  ],

  // Mock styles and static assets to prevent test crashes
  moduleNameMapper: {
    "^@/components/(.*)$": "<rootDir>/components/$1",
    "^@/lib/(.*)$": "<rootDir>/lib/$1",
    "^@/hooks/(.*)$": "<rootDir>/hooks/$1",
    "\\.(css|less|sass|scss)$": "identity-obj-proxy",
    "\\.(jpg|jpeg|png|gif|webp|svg)$":
      "<rootDir>/__mocks__/fileMock.js",
  },

  // Extra setup before tests run
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],

  // Coverage reports
  collectCoverage: true,
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],

  // Clear mocks between tests
  clearMocks: true,
};

module.exports = createJestConfig(customJestConfig);
