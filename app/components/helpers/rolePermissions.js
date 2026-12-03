export const CFO_EQUIVALENT_TAGS = ["CFO"];

export const hasCfoPermissions = (roleTag) => {
  return CFO_EQUIVALENT_TAGS.includes(roleTag);
};

export const FINANCE_OFFICER_TAGS = ["FO", "FCO"];

export const hasFinanceOfficerPermissions = (roleTag) =>
  FINANCE_OFFICER_TAGS.includes(roleTag);

export const matchesApprovalRole = (role, roleName) =>
  role?.name === roleName ||
  (roleName === "Finance Officer" && hasFinanceOfficerPermissions(role?.tag));
