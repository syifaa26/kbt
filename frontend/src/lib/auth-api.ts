export type UserRole = "PENCARI" | "PEMILIK";

type RegisterInput = {
  nama: string;
  email: string;
  password: string;
  role: UserRole;
};

type LoginInput = {
  email: string;
  password: string;
};

export type AuthUser = {
  id: string;
  nama: string;
  email: string;
  role: UserRole;
};

type StoredUser = AuthUser & {
  password: string;
};

const USERS_KEY = "kosfinderDummyUsers";

function getStoredUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  const saved = window.localStorage.getItem(USERS_KEY);
  return saved ? (JSON.parse(saved) as StoredUser[]) : [];
}

function saveStoredUsers(users: StoredUser[]) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function createMockToken(user: AuthUser) {
  const header = window.btoa(JSON.stringify({ alg: "none", typ: "JWT" }));
  const payload = window.btoa(JSON.stringify(user));
  return `${header}.${payload}.dummy-signature`;
}

export async function registerUser(input: RegisterInput) {
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  const users = getStoredUsers();
  const email = input.email.trim().toLowerCase();
  const existingUser = users.find((user) => user.email === email);

  if (existingUser) {
    throw new Error("Email sudah terdaftar.");
  }

  const user: StoredUser = {
    id: `user-${Date.now()}`,
    nama: input.nama.trim(),
    email,
    password: input.password,
    role: input.role,
  };

  saveStoredUsers([...users, user]);

  return {
    message: "Registrasi berhasil.",
    data: {
      id: user.id,
      nama: user.nama,
      email: user.email,
      role: user.role,
    },
  };
}

export async function loginUser(input: LoginInput): Promise<{ token: string; user: AuthUser }> {
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  const users = getStoredUsers();
  const email = input.email.trim().toLowerCase();
  const user = users.find((storedUser) => storedUser.email === email && storedUser.password === input.password);

  if (!user) {
    throw new Error("Email atau password salah.");
  }

  const authUser: AuthUser = {
    id: user.id,
    nama: user.nama,
    email: user.email,
    role: user.role,
  };

  return {
    token: createMockToken(authUser),
    user: authUser,
  };
}
