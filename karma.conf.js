module.exports = function (config) {
  config.set({
    frameworks: ['jasmine'],
    files: ['src/**/*.spec.ts'],
    reporters: ['progress', 'junit'],
    junitReporter: {
      outputDir: 'test-results',
      outputFile: 'junit-report.xml',
      useBrowserName: false
    },
    browsers: ['ChromeHeadless'],
    singleRun: true
  });
};