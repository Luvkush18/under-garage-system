export const currentUser = {
  id: "1",
  username: "luvkush",
  displayName: "Luvkush",
  initials: "L",
};

export const allUsers = [
  { id: "1", username: "luvkush", displayName: "Luvkush", initials: "L" },
  { id: "2", username: "manas", displayName: "Manas", initials: "M" },
  { id: "3", username: "aditya", displayName: "Aditya", initials: "A" },
];

export function getUserById(id: string) {
  return allUsers.find((u) => u.id === id) ?? allUsers[0];
}

export function getUserInitialColor(initials: string): string {
  const colors: Record<string, string> = {
    L: "bg-indigo-600",
    M: "bg-violet-600",
    A: "bg-emerald-600",
  };
  return colors[initials] ?? "bg-slate-600";
}
