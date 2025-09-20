export const auth = {
  isAuthenticated: false,
  login(email, password) {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser && storedUser.email === email && storedUser.password === password) {
      this.isAuthenticated = true;
      localStorage.setItem("auth", "true");
      return true;
    }
    return false;
  },
  register(email, password) {
    localStorage.setItem("user", JSON.stringify({ email, password }));
  },
  logout() {
    this.isAuthenticated = false;
    localStorage.removeItem("auth");
  },
  checkAuth() {
    return localStorage.getItem("auth") === "true";
  }
};
