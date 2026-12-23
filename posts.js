
//My first Script
async function printPosts() {
  try {
    // 1. fetch the posts
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    // 2. if response is not ok, throw an error
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    // 3. read the JSON
    const posts = await response.json();

    // 4. print the first 5 titles
    posts.slice(0, 5).forEach((post) => console.log(post.title));
  } catch (error) {
    console.error("Something went wrong:", error.message);
  }
}

printPosts();