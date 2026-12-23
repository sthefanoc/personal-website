module.exports = {
  ci: {
    collect: {
      startServerCommand: 'pnpm start',
      url: ['http://localhost:3000/en', 'http://localhost:3000/en/about'],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        // Gzip/Brotli transfer sizes in bytes. Use median results for timing noise.
        'resource-summary:script:size': [
          'error',
          { maxNumericValue: 450 * 1024, aggregationMethod: 'median' },
        ],
        'resource-summary:image:size': [
          'error',
          { maxNumericValue: 500 * 1024, aggregationMethod: 'median' },
        ],
        'largest-contentful-paint': [
          'error',
          { maxNumericValue: 2500, aggregationMethod: 'median' },
        ],
        'cumulative-layout-shift': [
          'error',
          { maxNumericValue: 0.1, aggregationMethod: 'median' },
        ],
        'total-blocking-time': [
          'warn',
          { maxNumericValue: 200, aggregationMethod: 'median' },
        ],
        'categories:performance': ['warn', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['warn', { minScore: 0.95 }],
        'categories:seo': ['warn', { minScore: 0.95 }],
      },
    },
    upload: { target: 'filesystem', outputDir: '.lighthouseci/reports' },
  },
};
