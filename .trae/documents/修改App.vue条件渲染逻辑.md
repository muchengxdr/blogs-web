## 问题分析
用户已经创建了个人中心组件 `Dashboard.vue`，并且该组件已经有了自己的导航栏。当前全局导航栏和底部导航栏在 `App.vue` 中通过条件渲染实现，只在非 `/publish` 路由时显示。用户希望在访问个人中心页面时，不显示全局的顶部导航栏和底部导航栏。

## 解决方案
修改 `App.vue` 文件中的条件渲染逻辑，在路由为 `/profile` 时也不显示导航栏和底部栏。

## 具体修改步骤
1. 打开 `src/App.vue` 文件
2. 修改第4行的条件判断，将 `$route.path !== '/publish'` 改为 `$route.path !== '/publish' && $route.path !== '/profile'`
3. 修改第8行的条件判断，将 `$route.path !== '/publish'` 改为 `$route.path !== '/publish' && $route.path !== '/profile'`
4. 修改第42行的样式，确保个人中心页面的内容不会被全局导航栏的 margin-top 影响，添加针对 `/profile` 路由的特殊样式

这样，当用户访问 `/profile` 路由时，全局的顶部导航栏和底部导航栏都不会显示，只会显示 `Dashboard.vue` 组件自带的导航栏。