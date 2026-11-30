module.exports = function (config) {
  config.set({
    frameworks: ['jasmine'],
    files: [
      { pattern: 'src/**/*.spec.ts', watched: false },
      { pattern: 'src/**/*.spec.tsx', watched: false }
    ],
    preprocessors: {
      'src/**/*.spec.ts': ['esbuild'],
      'src/**/*.spec.tsx': ['esbuild']
    },
    esbuild: {
      plugins: [
        {
          name: 'istanbul-coverage',
          setup(build) {
            const fs = require('fs');
            const { createInstrumenter } = require('istanbul-lib-instrument');
            const instrumenter = createInstrumenter({ esModules: true });
            build.onLoad({ filter: /src[\\/]utils[\\/].*\.ts$/ }, async (args) => {
              const source = await fs.promises.readFile(args.path, 'utf8');
              const esbuild = require('esbuild');
              const transformed = await esbuild.transform(source, { loader: 'ts', sourcemap: 'inline' });
              const instrumented = instrumenter.instrumentSync(transformed.code, args.path);
              return { contents: instrumented, loader: 'js' };
            });
          }
        }
      ],
      target: 'es2020',
      jsx: 'automatic'
    },
    reporters: ['progress', 'coverage'],
    coverageReporter: {
      dir: 'coverage',
      reporters: [
        { type: 'html', subdir: 'html' },
        { type: 'text-summary' }
      ]
    },
    browsers: ['ChromeHeadless'],
    singleRun: true
  });
};