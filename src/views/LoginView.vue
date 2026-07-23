<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import accountService from "../api/accountService";

const username = ref("");
const password = ref("");
const router = useRouter();

async function login() {
  const res = await accountService.login(username.value, password.value);
  router.push(`/account/${res.data.accountId}`);
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-card">
      <h2>WELCOME BACK</h2>
      <div class="auth-input-group">
        <input v-model="username" placeholder="Username" />
      </div>
      <div class="auth-input-group">
        <input v-model="password" type="password" placeholder="Password" />
      </div>
      <button class="auth-btn" @click="login">LOG IN</button>

      <p class="auth-footer">
        Don't have an account?
        <router-link to="/register" class="auth-link">Register</router-link>
      </p>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1f37 0%, #0c0e1a 100%);
}

.auth-card {
  background: #2d344b;
  width: 100%;
  max-width: 400px;
  padding: 40px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  text-align: center;
}

.auth-card h2 {
  color: #ffffff;
  margin-bottom: 30px;
  font-weight: 600;
  letter-spacing: 1px;
}

.auth-input-group {
  margin-bottom: 20px;
}

.auth-input-group input {
  width: 100%;
  padding: 12px 15px;
  background: #1a1f37;
  border: 1px solid #3d445e;
  border-radius: 8px;
  color: white;
  font-size: 1rem;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.auth-input-group input:focus {
  border-color: #cb3cff;
  outline: none;
}

.auth-btn {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(87deg, #cb3cff 0, #7f25fb 100%);
  color: white;
  font-weight: bold;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 10px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.auth-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(203, 60, 255, 0.4);
}

.auth-footer {
  margin-top: 20px;
  color: #8898aa;
  font-size: 0.85rem;
}

.auth-link {
  color: #cb3cff;
  text-decoration: none;
  font-weight: bold;
}
</style>
