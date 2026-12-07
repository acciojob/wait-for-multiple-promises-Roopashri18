const output = document.getElementById("output");

output.innerHTML = `
    <tr>
        <td colspan="2">Loading...</td>
    </tr>
`;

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

const promise1 = createPromise();
const promise2 = createPromise();
const promise3 = createPromise();

Promise.all([promise1, promise2, promise3])
    .then((results) => {

        // Find the longest promise time
        const totalTime = Math.max(...results);

        output.innerHTML = "";

        results.forEach((time, index) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>Promise ${index + 1}</td>
                <td>${time.toFixed(3)}</td>
            `;

            output.appendChild(row);
        });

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