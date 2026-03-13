<!-- src/views/Order/index.vue -->
<template>
  <div class="order-container">
    <!-- 添加导航菜单 -->
    <div class="order-nav">
      <el-menu 
        :default-active="activeMenu" 
        mode="horizontal" 
        @select="handleMenuSelect"
      >
        <el-menu-item index="order-list">
          <router-link :to="{ name: 'OrderList' }">订单列表</router-link>
        </el-menu-item>
        <el-menu-item index="order-back">
          <router-link :to="{ name: 'OrderBack' }">退货订单</router-link>
        </el-menu-item>
      </el-menu>
    </div>
    
    <!-- 显示子路由内容 -->
    <div class="order-content">
      <router-view/>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OrderLayout',
  computed: {
    activeMenu() {
      // 根据当前路由激活对应菜单
      if (this.$route.path.includes('order-back')) {
        return 'order-back'
      }
      return 'order-list'
    }
  },
  methods: {
    handleMenuSelect(index) {
      if (index === 'order-list') {
        this.$router.push({ name: 'OrderList' })
      } else if (index === 'order-back') {
        this.$router.push({ name: 'OrderBack' })
      }
    }
  }
}
</script>

<style scoped>
.order-nav {
  margin-bottom: 20px;
  border-bottom: 1px solid #e6e6e6;
}
.order-content {
  padding: 20px;
  background: #fff;
}
</style>