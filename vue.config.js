
const { defineConfig } = require('@vue/cli-service')
const path = require("path");
const resolve = function(dir) {
  return path.join(__dirname, dir);
};
const themePath = path.join(__dirname, './src/assets/less/theme.less')
module.exports = defineConfig({
  lintOnSave: false,
  transpileDependencies: true,
  outputDir: "dist",
  publicPath:'./',
  productionSourceMap: false,
  chainWebpack: config => {
    config.resolve.alias
      .set("@", resolve("src"))
      .set("@v", resolve("src/views"))
      .set("@c", resolve("src/components"))
      .set("@u", resolve("src/utils"))
      .set("@s", resolve("src/service")); /* 别名配置 */
    config.optimization.runtimeChunk("single");
  },
  devServer: {
   
    port: 8001,
    https: false,
    open: false,
    proxy: {
      '/api': {
        target: 'http://120.78.71.212',  
        ws:true,
        changeOrigin: true,  
        pathRewrite: {
          '^/api': ''  
        }
      },
      '/ajax': {
        target: 'http://120.78.71.212', 
        ws: true,  
        changeOrigin: true,  
        pathRewrite: {
          '^/ajax': '/ajax'  
        }
      },
    },
    
  },
  transpileDependencies: true,
  css: {
    loaderOptions: {
      less: {
        
        lessOptions: {
          modifyVars: {
            hack: `true; @import "${themePath}";`,
          },
        },
      },
    },
  },

})
