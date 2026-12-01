---
title: 架构
description: 'Gramps Web 前端的架构：Web 组件、数据流和身份验证。'
---

## 组件

前端由 Web 组件构成。这些组件定义在 `src` 目录中的 Javascript 文件内。

通常，每个文件定义一个组件，以
```javascript
class GrampsjsSomeElement extends LitElement
```
开头，并以
```javascript
customElements.define('grampsjs-some-element', GrampsjsSomeElement)`
```
结尾，该定义会创建新的 HTML 元素 `grampsjs-some-element`，以便在其他位置使用。

`index.html` 中引入的主入口点是 `GrampsJs.js` 中定义的 `gramps-js` 元素。该元素包含所有独立页面的定义（这些页面实际上对应于根据路由/URL 显示或隐藏的元素）、菜单以及路由功能。

`src/views` 目录中的组件通常对应于从后端获取数据的整页组件（例如人员列表视图），而 `src/components` 中的组件通常是视图内部使用的较小构建块，其数据来自父元素提供的属性。不过，这种划分并非严格规定。

## 数据流

数据通过 `src/api.js` 中的 `apiGet`、`apiPut` 和 `apiPost` 方法与后端/API 交换，这些方法会自动处理身份验证。

数据通过属性从父组件传递到子组件（请参阅 [Lit 文档](https://lit.dev/docs/components/properties/)）。

当需要将数据从子组件传回父组件时，可以使用自定义事件。这些事件可以通过 `src/api.js` 中的 `fireEvent` 函数触发，并使用 Lit 的 `@` 语法监听 [(文档)](https://lit.dev/docs/components/events/)。

## 身份验证

刷新令牌和身份验证令牌存储在浏览器的本地存储中。每当发起 API 调用且令牌已过期时，系统会使用存储的刷新令牌获取新的访问令牌，然后重复执行 API 调用。

用户的授权范围存储在访问令牌的声明中，可通过 `getPermissions` 函数获取，并在顶层 `GrampsJs` 元素中用于设置布尔属性 `canAdd`、`canEdit` 和 `canManageUsers`。这些属性会向下传递给子元素，以实现特定于授权的功能。
