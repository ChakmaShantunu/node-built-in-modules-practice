const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

//For single url info extract
// rl.question("Enter a Url:", (inputUrl) => {
//     try {
//         const myUrl = new URL(inputUrl);

//         console.log("Domain:", myUrl.hostname);
//         console.log("Pathname:", myUrl.pathname);

//         if ([...myUrl.searchParams].length === 0) {
//             console.log("No query found");
//         } else {
//             myUrl.searchParams.forEach((value, key) => {
//                 console.log(`${key}: ${value}`)
//             })
//         }
//     } catch (error) {
//         console.log("Invalid URl! Please enter a valid URL e.g. https://example.com")
//     }
//     rl.close();
// });

// {for multiple url info extract}

rl.question("Enter two url separated by comma:", (input) => {
    const urls = input.split(",").map(url => url.trim());

    urls.forEach((inputUrl, index) => {
        try {
            const myUrl = new URL(inputUrl);

            console.log(`URL ${index + 1} information:`)

            console.log("Domain:", myUrl.hostname);
            console.log("Pathname:", myUrl.pathname);

            if ([...myUrl.searchParams].length === 0) {
                console.log("No query found");
            } else {
                myUrl.searchParams.forEach((value, key) => {
                    console.log(`${key}: ${value}`)
                })
            }
        } catch (error) {
            console.log("Invalid URl! Please enter a valid URL e.g. https://example.com")
        }

    });
    rl.close();
});
