import { SubscriptionTier } from "@/types/models";

export async function initializeRevenueCat() {
  // TODO: RevenueCat Purchases.configure(...) entegrasyonu.
}

export async function purchasePackage(tier: SubscriptionTier) {
  // TODO: Offerings -> packageId haritalamasi:
  // premium_monthly_50, premium_plus_monthly_100
  console.log("purchasePackage", tier);
}

export async function restorePurchases() {
  // TODO: Purchases.restorePurchases() implementasyonu.
  console.log("restorePurchases");
}
