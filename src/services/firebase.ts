// Firebase mock — replace with real SDK when credentials are available (Step 13).

export type IoTRecord = {
  iot_total_weight_item: number;
  weight_per_item: number;
};

export type IoTSnapshot = Record<string, IoTRecord>;

export async function firebaseSignIn(): Promise<void> {
  // Simulate auth delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  // In production: signInWithEmailAndPassword(auth, EMAIL, PASSWORD)
}

export function subscribeToIoT(callback: (data: IoTSnapshot) => void): () => void {
  // Return mock data — two products with discrepancies
  const mockData: IoTSnapshot = {
    AQ_1500: { iot_total_weight_item: 15000, weight_per_item: 25 }, // 600 physical vs -691 book
    LM_1500: { iot_total_weight_item: 11500, weight_per_item: 25 }, // 460 physical vs -455 book
  };
  const timer = setTimeout(() => callback(mockData), 800);
  return () => clearTimeout(timer);
  // In production: onValue(ref(db, 'products'), (snapshot) => callback(snapshot.val() ?? {}))
}
