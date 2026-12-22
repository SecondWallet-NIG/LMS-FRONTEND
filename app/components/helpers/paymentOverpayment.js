export function getPaymentOverpayment(payment) {
  const pending = payment?.status === "New" || payment?.status === "Processing";
  if (!pending) return { label: "Overpayment", amount: Number(payment?.excessAmount) || 0 };

  let amount = payment.estimatedExcessAmount;
  if (amount == null) {
    const snapshot = [
      payment.outstandingPrincipalAtLog,
      payment.currentInterestAtLog,
      payment.overdueAmountAtLog,
    ];
    if (snapshot.every(value => value != null && Number.isFinite(Number(value)))) {
      const outstanding = snapshot.reduce((sum, value) => sum + Number(value), 0);
      amount = Math.max(0, Number((Number(payment.amountLogged) - outstanding).toFixed(2)));
    }
  }
  return { label: "Estimated overpayment", amount: Number(amount) || 0 };
}
