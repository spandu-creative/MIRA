document.addEventListener('DOMContentLoaded', (event) => {
    addItemRow();
});

function addItemRow() {
    const list = document.getElementById('item-list');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td><input type="text" class="code" placeholder="e.g., A00.0" required></td>
        <td><input type="text" class="description" required></td>
        <td><input type="number" class="qty" min="1" value="1" oninput="updateTotal()"></td>
        <td><input type="number" class="rate" min="0" step="0.01" value="0.00" oninput="updateTotal()"></td>
        <td class="item-total">$0.00</td>
    `;
    list.appendChild(newRow);
}

function updateTotal() {
    let grandTotal = 0;
    const items = document.querySelectorAll('#item-list tr');

    items.forEach(row => {
        const qty = parseFloat(row.querySelector('.qty').value) || 0;
        const rate = parseFloat(row.querySelector('.rate').value) || 0;
        const total = qty * rate;
        row.querySelector('.item-total').textContent = `$${total.toFixed(2)}`;
        grandTotal += total;
    });

    document.getElementById('grand-total').textContent = `$${grandTotal.toFixed(2)}`;
}

function showErrors(messages) {
    const errorContainer = document.getElementById('error-management');
    errorContainer.innerHTML = messages.map(msg => `<p>${msg}</p>`).join('');
    errorContainer.style.display = 'block';
    // In a real MIRA system, an RPA bot might automatically flag this data for human review
}

function generateInvoice() {
    const clientName = document.getElementById('client-name').value;
    const invoiceDate = document.getElementById('invoice-date').value;
    const items = document.querySelectorAll('#item-list tr');
    const errors = [];

    // --- MIRA-style Billing Error Management (Frontend Validation) ---
    if (!clientName) errors.push('Patient name is required (Billing Error #101: Missing Patient Info).');
    if (!invoiceDate) errors.push('Date of Service is required (Billing Error #102: Missing DOS).');
    if (items.length === 0) errors.push('At least one procedure item is required.');

    items.forEach((row, index) => {
        const code = row.querySelector('.code').value;
        const desc = row.querySelector('.description').value;
        const qty = parseFloat(row.querySelector('.qty').value);
        if (!code || !desc || qty <= 0) {
            errors.push(`Row ${index + 1}: Invalid code, description, or quantity (Billing Error #201: Incomplete Documentation).`);
        }
        // Simulate a basic code format validation
        if (code && !/^[A-Z]\d{2,4}(\.\d{0,2})?$/.test(code)) {
             // Example regex for simple ICD-10 format validation (starts with a letter, followed by digits/optional decimal)
            errors.push(`Row ${index + 1}: Code format appears invalid: "${code}" (Billing Error #202: Invalid Code Format).`);
        }
    });
    
    if (errors.length > 0) {
        showErrors(errors);
        return;
    }
    // End Error Management

    // --- Invoice Generation Simulation ---
    document.getElementById('inv-client-name').textContent = clientName;
    document.getElementById('inv-date').textContent = new Date(invoiceDate).toDateString();
    document.getElementById('inv-grand-total').textContent = document.getElementById('grand-total').textContent;

    const invItemList = document.getElementById('inv-item-list');
    invItemList.innerHTML = '';
    
    items.forEach(row => {
        const newInvRow = document.createElement('tr');
        newInvRow.innerHTML = `
            <td>${row.querySelector('.code').value}</td>
            <td>${row.querySelector('.description').value}</td>
            <td>${row.querySelector('.qty').value}</td>
            <td>${row.querySelector('.item-total').textContent.replace('$', '')}</td>
        `;
        invItemList.appendChild(newInvRow);
    });

    // Toggle views
    document.getElementById('billing-form').classList.add('hidden');
    document.getElementById('invoice-display').classList.remove('hidden');
}

function resetForm() {
    document.getElementById('client-name').value = '';
    document.getElementById('invoice-date').value = '';
    document.getElementById('item-list').innerHTML = '';
    document.getElementById('grand-total').textContent = '$0.00';
    addItemRow();
    document.getElementById('billing-form').classList.remove('hidden');
    document.getElementById('invoice-display').classList.add('hidden');
    document.getElementById('error-management').style.display = 'none';
}
