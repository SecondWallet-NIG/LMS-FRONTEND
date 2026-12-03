import { FINANCE_OFFICER_TAGS } from "./rolePermissions";

//Dashboard Roles
export const dashboardAuthRoles = [
  "LO",
  "CFO",
  "CEO",
  "CAO",
  "ICO",
  "COF",
  ...FINANCE_OFFICER_TAGS,
  "LR0",
  "CTO",
  "HRM",
  "Dir",
  "System Admin",
];

// My-task Roles
export const myTaskAuthRoles = [
  "LO",
  "CFO",
  "CEO",
  "CAO",
  "ICO",
  "COF",
  ...FINANCE_OFFICER_TAGS,
  "LR0",
  "CTO",
  "HRM",
  "Dir",
  "System Admin",
];

// borrowers roles
export const borrowersAuthRoles = [
  "LO",
  "CFO",
  "CEO",
  "CAO",
  ...FINANCE_OFFICER_TAGS,
  "ICO",
  "COF",
  "LR0",
  "CTO",
  "Dir",
  "System Admin",
];

// create loan
export const createLoanAuthRoles = [
  "LO",
  "CTO",
  "CEO",
  "CFO",
  "Dir",
  "System Admin",
];

/** Whether the signed-in role may open / submit create-loan (mirrors backend allowlist). */
export const canCreateLoan = (roleTag, permissions = []) => {
  if (roleTag && createLoanAuthRoles.includes(roleTag)) {
    return true;
  }
  const perms = Array.isArray(permissions) ? permissions : [];
  return perms.some((p) =>
    /create[\s_-]?loan|loan[\s_-]?creat/i.test(String(p || ""))
  );
};

// loan application
export const loanApplicationAuthRoles = [
  "LO",
  "CFO",
  "CEO",
  "CAO",
  "ICO",
  ...FINANCE_OFFICER_TAGS,
  "COF",
  "LR0",
  "CTO",
  "Dir",
  "System Admin",
];

// loan drafts
export const loanDraftsAuthRoles = [
  "LO",
  "CFO",
  "CEO",
  "CAO",
  "ICO",
  "COF",
  ...FINANCE_OFFICER_TAGS,
  "LR0",
  "CTO",
  "Dir",
  "System Admin",
];

// disbursement
export const disbursementAuthRoles = [
  "LO",
  "CFO",
  "CEO",
  "CAO",
  "ICO",
  "COF",
  ...FINANCE_OFFICER_TAGS,
  "LR0",
  "CTO",
  "Dir",
  "System Admin",
];

// repayment
export const repaymentAuthRoles = [
  "LO",
  "CFO",
  "CEO",
  ...FINANCE_OFFICER_TAGS,
  "CAO",
  "ICO",
  "COF",
  "CTO",
  "LR0",
  "Dir",
  "System Admin",
];

// payment history
export const paymentHistoryAuthRoles = [
  "LO",
  "CFO",
  "CEO",
  "CAO",
  ...FINANCE_OFFICER_TAGS,
  "ICO",
  "COF",
  "CTO",
  "LR0",
  "Dir",
  "System Admin",
];

// report
export const reportAuthRoles = [
  "LO",
  "CFO",
  "CEO",
  "CAO",
  ...FINANCE_OFFICER_TAGS,
  "HRM",
  "CTO",
  "Dir",
  "System Admin",
];

// plans (loanPackages)
export const plansAuthRoles = [
  "LO",
  "CFO",
  "CEO",
  "CAO",
  "CTO",
  "Dir",
  "System Admin",
];

// expenses
export const expensesAuthRoles = [
  // "LO",
  "CFO",
  "CEO",
  "CAO",
  "CTO",
  "HRM",
  "Dir",
  "OFA",
  "System Admin",
];

// asset management
export const assetManagementAuthRoles = [
  // "LO",
  "CFO",
  "CEO",
  "CAO",
  "HRM",
  "CTO",
  "OFA",
  "Dir",
  "System Admin",
];

// team management
export const teamManagementAuthRoles = [
  "CFO",
  "CEO",
  "CTO",
  "Dir",
  "HRM",
  "System Admin",
];

// investors
export const investorsAuthRoles = [
  "CFO",
  "CEO",
  "ICO",
  ...FINANCE_OFFICER_TAGS,
  "CTO",
  "Dir",
  "System Admin",
];

// employee dashboard
export const employeeDashboardAuthRoles = [
  "FDO",
  "LO",
  "CFO",
  "CEO",
  "CAO",
  "ICO",
  "COF",
  "GS",
  "CTO",
  "LR0",
  ...FINANCE_OFFICER_TAGS,
  "Dir",
  "OFA",
  "HRM",
  "System Admin",
];
