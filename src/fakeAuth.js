const fakeUsers = [
  { id: 1, email: "user@test.com", password: "123456", name: "Test User", role: "user" },
  { id: 2, email: "admin@test.com", password: "admin123", name: "Admin User", role: "admin" }
];

export function login(email, password) {
  const user = fakeUsers.find(u => u.email === email && u.password === password);
  
  if (user) {
    localStorage.setItem("user", JSON.stringify({ id: user.id, email: user.email, name: user.name, role: user.role }));
    return { success: true, user };
  }
  
  return { success: false, error: "Invalid email or password" };
}

export function register(name, email, password) {
  const existing = fakeUsers.find(u => u.email === email);
  
  if (existing) {
    return { success: false, error: "Email already exists" };
  }
  
  const newUser = { id: fakeUsers.length + 1, email, password, name, role: "user" };
  fakeUsers.push(newUser);
  localStorage.setItem("user", JSON.stringify({ id: newUser.id, email, name, role: "user" }));
  return { success: true, user: newUser };
}

export function logout() {
  localStorage.removeItem("user");
}

export function getCurrentUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

export function isAuthenticated() {
  return getCurrentUser() !== null;
}