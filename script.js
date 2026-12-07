//your JS code here. If required.
const output = document.getElementById("output");

// Display loading message initially
output.innerHTML = `
    <tr>
        <td colspan="2">Loading...</td>
    </tr>
`;

// Function to create a promise with random delay
function createPromise() {
    return new Promise((resolve) => {
        const startTime = performance.now();

        const delay = Math.floor(Math.random() * 2000) + 1000;

        setTimeout(() => {
            const timeTaken = (performance.now() - startTime) / 1000;
            resolve(timeTaken);
        }, delay);
    });
}

// Start measuring total time
const totalStartTime = performance.now();

// Create three promises
const promise1 = createPromise();
const promise2 = createPromise();
const promise3 = createPromise();

// Wait for all promises to resolve
Promise.all([promise1, promise2, promise3])
    .then((results) => {

        // Calculate total time
        const totalTime = (performance.now() - totalStartTime) / 1000;

        // Remove loading message
        output.innerHTML = "";

        // Display individual promise results
        results.forEach((time, index) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>Promise ${index + 1}</td>
                <td>${time.toFixed(3)}</td>
            `;

            output.appendChild(row);
        });

        // Display total time
        const totalRow = document.createElement("tr");

        totalRow.innerHTML = `
            <td><strong>Total</strong></td>
            <td>${totalTime.toFixed(3)}</td>
        `;

        output.appendChild(totalRow);
    })
    .catch((error) => {
        console.log(error);
    });