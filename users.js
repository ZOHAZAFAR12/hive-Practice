async function printUsers() {
    //  1. fetch the posts
    try{
        const response  = await fetch("https://jsonplaceholder.typicode.com/users")
    
    // 2. if response is not ok, throw an error

    if(!response.ok){
        throw new Error(`Request failed: ${response.status}`);
    }

    // 3. read the JSON
    const users = await response.json();

    // 4. print the first 3 users
    users.slice(0, 3).forEach((users) => console.log(users.name));
  } catch (error) {
    console.error("Something went wrong:", error.message);
  }

}
printUsers();