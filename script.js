// Data arrays
const items = ['5', '2', '9', '1', '7', '4', '6', '8'];
const chunked = [['5', '2', '9'], ['1', '7', '4'], ['6', '8']];

// Logic to format the data
const rawData = items.join('');
const chunkedData = chunked.map(group => group.join('')).join(' - ');

// Select the display element
const displayArea = document.getElementById('display-area');

// Output to the screen instead of the console
displayArea.innerHTML = `
    <span class="label">Ungrouped (Hard to remember):</span>
    <span class="data-value">${rawData}</span>

    <span class="label">Chunked (Easy to remember):</span>
    <span class="data-value highlight">${chunkedData}</span>

    <div class="explanation">
        Chunking reduces cognitive load by organizing 8 individual digits 
        into 3 manageable groups.
    </div>
`;