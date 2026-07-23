<script setup>
defineProps({
  transactions: Array,
  username: String
});
</script>

<template>
  <div class="transaction-list">
    <h3 class="module-title">Performance (Transactions)</h3>
    <table class="data-table">
      <thead>
      <tr>
        <th>USERNAME</th>
        <th>TYPE</th>
        <th>AMOUNT</th>
        <th>DATE</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="t in transactions" :key="t.id">
        <td>
          <div class="user-profile">
            <span class="username">{{ username || 'User' }}</span>
            <div class="avatar"></div>
          </div>
        </td>
        <td>
            <span :class="['badge', t.type]">
              {{ t.type }}
            </span>
        </td>
        <td class="amount-cell">${{ t.amount }}</td>
        <td class="date-cell">{{ new Date(t.createdAt).toLocaleDateString() }}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.module-title { color: #8898aa; font-size: 0.9rem; text-transform: uppercase; margin-bottom: 20px; }

.data-table { width: 100%; border-collapse: collapse; }

.data-table th {
  text-align: left;
  color: #8898aa;
  font-size: 0.75rem;
  padding-bottom: 15px;
  border-bottom: 1px solid #3d445e;
}

.data-table td { padding: 15px 0; border-bottom: 1px solid #3d445e; }

.badge {
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: bold;
  text-transform: uppercase;
}

.credit { background: rgba(45, 206, 137, 0.2); color: #2dce89; }
.debit { background: rgba(245, 54, 92, 0.2); color: #f5365c; }

.amount-cell { font-weight: bold; }
.date-cell { color: #8898aa; }
</style>
