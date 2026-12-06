type OperatorProfile = { id: string; name: string; email: string };
type OperatorLog = { user_id: string | null; user_name: string | null };

export function isOperatorName(value: string | null | undefined) {
  return !!value?.trim() && !value.includes("@");
}

export function auditOperatorName(log: OperatorLog, profiles: OperatorProfile[]) {
  // Keep the historical human name; only resolve missing names and login identifiers.
  if (isOperatorName(log.user_name)) return log.user_name?.trim() ?? "Operador não identificado";
  const profile = log.user_id
    ? profiles.find((row) => row.id === log.user_id)
    : profiles.find((row) => row.email.toLowerCase() === log.user_name?.trim().toLowerCase());
  return isOperatorName(profile?.name) ? profile?.name.trim() ?? "Operador não identificado" : "Operador não identificado";
}