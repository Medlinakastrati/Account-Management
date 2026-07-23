<script setup>
import { ref } from "vue";
import accountService from "../api/accountService";

const props = defineProps({ accountId: String });
const emit = defineEmits(["updated"]);

const amount = ref(0);
const type = ref("credit");

async function submit() {
  await accountService.addTransaction(props.accountId, type.value, amount.value);
  amount.value = 0;
  emit("updated");
}
</script>

<template>
  <div class="transaction-form">
    <h3 class="module-title">New Transaction</h3>
    <div class="input-group">
      <select v-model="type">
        <option value="credit">Credit</option>
        <option value="debit">Debit</option>
      </select>
      <input type="number" v-model="amount" placeholder="0.00" />
      <button @click="submit">SUBMIT</button>
    </div>
  </div>
</template>

<style scoped>
.input-group { display: flex; flex-direction: column; gap: 15px; }

select, input {
  background: #1a1f37;
  border: 1px solid #3d445e;
  border-radius: 5px;
  color: white;
  padding: 12px;
}

button {
  background: linear-gradient(87deg, #5e72e4 0, #825ee4 100%);
  border: none;
  border-radius: 5px;
  color: white;
  padding: 12px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s;
}

button:hover { transform: translateY(-2px); }
</style>
