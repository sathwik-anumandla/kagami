const url = "https://kagami-production.up.railway.app/signals/update";
const authToken = "sfaaweSSHebafhnHJoqeirh";

async function run() {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "Content-Type": "application/json",
      },
    });

    console.log("Response status:", response.status);

    const text = await response.text();
    console.log("Response body:", text);
  } catch (err) {
    console.error("Cron job failed:", err);
  }
}

run();
