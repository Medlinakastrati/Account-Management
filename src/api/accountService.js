import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5147/api/accounts"
});

export default {
  login(username, password) {
    return api.post("/login", { username, password });
  },

  register(username, password) {
    return api.post("/register", { username, password });
  },

  getBalance(accountId) {
    return api.get(`/${accountId}/balance`);
  },

  getTransactions(accountId) {
    return api.get(`/${accountId}/transactions`);
  },

  addTransaction(accountId, type, amount) {
    return api.post(`/${accountId}/transaction`, {
      type,
      amount
    });
  }
};
