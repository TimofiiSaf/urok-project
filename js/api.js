export async function getSaleEndDate() {

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(new Date("2025-08-20T23:59:59"));
    }, 500);
  });
}
