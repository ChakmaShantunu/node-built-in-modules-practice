
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Enter a url:", (inputUrl) => {
    try {
        const myUrl = new URL(inputUrl)

        console.log("Domain:", myUrl.hostname);
        console.log("Pathname:", myUrl.pathname);

        if ([...myUrl.searchParams].length === 0) {
            console.log("No queries found");
        } else {
            myUrl.searchParams.forEach((value, key) => {
                console.log(`${key}: ${value}`)
            })
        }
    } catch (error) {
        console.log("Invalid url! Please enter a valid one, e.g:https://example.com")
    }

    rl.close();
});