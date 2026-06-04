module.exports = {
  env: {
    NODE_ENV: '"production"'
  },
  defineConstants: {
  },
  mini: {
    terser: {
      enable: true,
      config: {
        compress: {
          drop_console: true,
          drop_debugger: true
        }
      }
    }
  },
  h5: {}
}
