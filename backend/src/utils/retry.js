export async function retry(fn, retries = 3, delay = 1000) {

  for (let attempt = 1; attempt <= retries; attempt++) {

    try {

      return await fn();

    } catch (err) {

      if (attempt === retries) {
        throw err;
      }

      console.log(`[RETRY] Attempt ${attempt} failed. Retrying...`);

      await new Promise(r => setTimeout(r, delay));

    }

  }

}