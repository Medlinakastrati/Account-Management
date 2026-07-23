<script setup>
import { ref, onMounted, computed } from "vue";
import accountService from "../api/accountService";
import TransactionForm from "../components/TransactionForm.vue";
import TransactionList from "../components/TransactionList.vue";
import BalanceCard from "../components/BalanceCard.vue";
import {useRouter} from "vue-router";

const props = defineProps({ id: String });

const router = useRouter();

const balance = ref(0);
const transactions = ref([]);
const search = ref("");
const username= ref("");

async function loadData() {
  balance.value = (await accountService.getBalance(props.id)).data;
  transactions.value = (await accountService.getTransactions(props.id)).data.transactions;
  username.value = (await accountService.getTransactions(props.id)).data.username;
}

onMounted(loadData);

const filteredTransactions = computed(() => {
  const searchTerm = search.value.toLowerCase();

  return transactions.value.filter(t => {
    const matchType = t.type.toLowerCase().includes(searchTerm);
    const matchAmount = t.amount.toString().includes(searchTerm);
    const dateString = new Date(t.createdAt).toLocaleString().toLowerCase();
    const matchDate = dateString.includes(searchTerm);
    return matchType || matchAmount || matchDate;
  });
});

function logout() {
  router.push("/login");
}
</script>

<template>
  <div class="dashboard-container">
    <nav class="top-nav">
      <div class="nav-left">
        <h2>DASHBOARD</h2>
      </div>
      <div class="nav-right">
        <div class="search-box">
          <input v-model="search" placeholder="Search By Transaction..." />
          <span class="search-icon">🔍</span>
        </div>
        <div>
          <div class="user-profile">
            <span class="username">{{ username || 'User' }}</span>
            <div class="avatar"></div>

          </div>
          <div class="logout" @click="logout">log out</div>
        </div>
      </div>
    </nav>

    <div class="content-grid">
      <div class="module balance-module">
        <BalanceCard :balance="balance" />
      </div>

      <div class="module form-module">
        <TransactionForm :accountId="id" @updated="loadData" />
      </div>

      <div class="module list-module">
        <TransactionList :username="username" :transactions="filteredTransactions" />
      </div>
    </div>
  </div>
</template>

<style>
:host, body {
  background-color: #1a1f37;
  color: #ffffff;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.dashboard-container {
  padding: 20px;
  min-height: 100vh;
}

.top-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding: 10px 0;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.search-box {
  background: #2d344b;
  border-radius: 8px;
  padding: 5px 15px;
  display: flex;
  align-items: center;
}

.search-box input {
  background: transparent;
  border: none;
  color: white;
  outline: none;
  padding: 8px;
}

.user-profile {
  display: flex;
  align-items: center;
  justify-items: flex-end;
  gap: 10px;
}

.avatar {
  width: 35px;
  height: 35px;
  background: #5e72e4;
  border-radius: 50%;
}

.module {
  background: #2d344b;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.3);
  margin-bottom: 20px;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.list-module {
  grid-column: span 2;
}

.logout:hover {
  cursor: pointer;
}
</style>
