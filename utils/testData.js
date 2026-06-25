export function generateBusinessData() {
  const timestamp = Date.now();
  return {
    corporationName: `GeekyAnts Test ${timestamp}`,
    businessName: `Quality - GeekyAnts ${timestamp}`,
    category: 'academic department',
    tag: 'Test',
    street: 'NS palya 2nd stage',
    city: 'Bangalore',
    state: 'California',
    zip: '90001',
    country: 'United States',
  };
}