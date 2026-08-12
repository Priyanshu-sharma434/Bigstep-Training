// github.js

export async function getGithubUser(username) {

  // Controller that can cancel the request
  const controller = new AbortController();

  // Cancel request after 5 seconds
  const timer = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {

    // Try maximum 3 times
    for (let attempt = 1; attempt <= 3; attempt++) {

      try {

        console.log("Fetching:", username);

        const response = await fetch(
          `https://api.github.com/users/${username}`,
          {
            signal: controller.signal
          }
        );

        // User doesn't exist
        if (response.status === 404) {
          throw new Error("User not found");
        }

        // Request worked
        if (response.ok) {

          const data = await response.json();

          return {
            username: data.login,
            name: data.name,
            followers: data.followers,
            repositories: data.public_repos
          };
        }

        throw new Error("GitHub request failed");

      } catch (error) {

        console.log(
          "Attempt",
          attempt,
          "failed"
        );

        // Don't retry after the third attempt
        if (attempt === 3) {
          throw error;
        }

        // Wait before retrying
        await new Promise((resolve) => {
          setTimeout(resolve, attempt * 1000);
        });
      }
    }

  } finally {

    // Remove the 5-second timer
    clearTimeout(timer);
  }
}