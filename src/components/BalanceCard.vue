<script setup>
defineProps({ balance: Number });
</script>

<template>
  <div class="balance-card">
    <p class="label">Total Balance</p>
    <h2 class="balance-value">{{ balance.toLocaleString() }} €</h2>
    <div class="trend-indicator">
      <span class="trend-up">▲ 3.48%</span> Since last month
    </div>
  </div>
</template>

<style scoped>
.label { color: #8898aa; margin: 0; font-size: 0.9rem; }
.balance-value { font-size: 2rem; margin: 10px 0; font-weight: 700; }
.trend-up { color: #2dce89; margin-right: 5px; }
.trend-indicator { font-size: 0.8rem; color: #adb5bd; }
</style>
