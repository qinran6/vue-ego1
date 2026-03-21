import store from '../store/index'
//持久化
let user = localStorage.getItem('user')
if(user){
  user=JSON.parse(user);
  store.commit('loginModule/setUser',user)//// 存入 Vuex
}
//这段代码实现了Vuex 状态持久化
//简单说：把用户信息保存到浏览器的 localStorage 中，刷新页面后数据不会丢失。