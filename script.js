// GOSI Rates Configuration
const GOSI_RATES = {
    'saudi-existing': {
        name: 'Saudi National (Existing Employee)',
        employee: {
            pension: 9.0,
            unemployment: 0.75,
            total: 9.75
        },
        employer: {
            pension: 9.0,
            disability: 2.0,
            unemployment: 0.75,
            total: 11.75
        },
        description: 'For Saudi employees who joined before July 3, 2024. Employee contributes 9.75% (9% pension + 0.75% unemployment). Employer contributes 11.75% (9% pension + 2% disability + 0.75% unemployment).'
    },
    'saudi-new': {
        name: 'Saudi National (New Employee)',
        employee: {
            pension: 9.5,
            unemployment: 0,
            total: 9.5
        },
        employer: {
            pension: 9.5,
            disability: 2.0,
            unemployment: 0,
            total: 11.5
        },
        description: 'For Saudi employees who joined after July 3, 2024. As of July 2025, employee and employer each contribute 9.5% for pension (increasing 0.5% annually until 2028) and employer contributes additional 2% for disability. Note: Rates shown are as of July 2025.'
    },
    'expatriate': {
        name: 'Expatriate (Non-Saudi)',
        employee: {
            total: 0
        },
        employer: {
            disability: 2.0,
            total: 2.0
        },
        description: 'For non-Saudi employees. Employee pays 0%. Employer contributes 2% for occupational hazards only.'
    }
};

// GOSI Limits
const GOSI_MIN_BASE = 1500;
const GOSI_MAX_BASE = 45000;

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-SA', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

// Calculate GOSI base (Basic + Housing, capped at limits)
function calculateGosiBase(basicSalary, housingAllowance) {
    const base = basicSalary + housingAllowance;

    if (base < GOSI_MIN_BASE) {
        return GOSI_MIN_BASE;
    } else if (base > GOSI_MAX_BASE) {
        return GOSI_MAX_BASE;
    }

    return base;
}

// Calculate GOSI deductions
function calculateGOSI(employeeType, gosiBase) {
    const rates = GOSI_RATES[employeeType];

    const employeeContribution = (gosiBase * rates.employee.total) / 100;
    const employerContribution = (gosiBase * rates.employer.total) / 100;

    return {
        employeeContribution,
        employerContribution,
        rates,
        gosiBase
    };
}

// Generate GOSI breakdown HTML
function generateGosiBreakdown(employeeType, gosiBase) {
    const rates = GOSI_RATES[employeeType];
    let html = '';

    if (employeeType === 'saudi-existing') {
        html += `
            <div class="gosi-breakdown-item">
                <span>Pension (9%):</span>
                <span>${formatCurrency((gosiBase * 9) / 100)} SAR</span>
            </div>
            <div class="gosi-breakdown-item">
                <span>Unemployment (0.75%):</span>
                <span>${formatCurrency((gosiBase * 0.75) / 100)} SAR</span>
            </div>
        `;
    } else if (employeeType === 'saudi-new') {
        html += `
            <div class="gosi-breakdown-item">
                <span>Pension (9.5%):</span>
                <span>${formatCurrency((gosiBase * 9.5) / 100)} SAR</span>
            </div>
        `;
    } else if (employeeType === 'expatriate') {
        html += `
            <div class="gosi-breakdown-item">
                <span>No employee contribution</span>
                <span>0.00 SAR</span>
            </div>
        `;
    }

    return html;
}

// Generate employer GOSI breakdown
function generateEmployerGosiInfo(employeeType, gosiBase) {
    const rates = GOSI_RATES[employeeType];
    let info = 'Employer contributions: ';

    if (employeeType === 'saudi-existing') {
        const pension = formatCurrency((gosiBase * 9) / 100);
        const disability = formatCurrency((gosiBase * 2) / 100);
        const unemployment = formatCurrency((gosiBase * 0.75) / 100);
        info += `Pension ${pension} SAR (9%), Disability ${disability} SAR (2%), Unemployment ${unemployment} SAR (0.75%)`;
    } else if (employeeType === 'saudi-new') {
        const pension = formatCurrency((gosiBase * 9.5) / 100);
        const disability = formatCurrency((gosiBase * 2) / 100);
        info += `Pension ${pension} SAR (9.5%), Disability ${disability} SAR (2%)`;
    } else if (employeeType === 'expatriate') {
        const disability = formatCurrency((gosiBase * 2) / 100);
        info += `Occupational Hazards ${disability} SAR (2%)`;
    }

    return info;
}

// Main calculation function
function calculateSalary(event) {
    event.preventDefault();

    // Get input values
    const employeeType = document.getElementById('employeeType').value;
    const basicSalary = parseFloat(document.getElementById('basicSalary').value) || 0;
    const housingAllowance = parseFloat(document.getElementById('housingAllowance').value) || 0;
    const transportationAllowance = parseFloat(document.getElementById('transportationAllowance').value) || 0;
    const otherAllowances = parseFloat(document.getElementById('otherAllowances').value) || 0;

    // Calculate GOSI base
    const gosiBase = calculateGosiBase(basicSalary, housingAllowance);

    // Calculate GOSI
    const gosi = calculateGOSI(employeeType, gosiBase);

    // Calculate totals
    const grossSalary = basicSalary + housingAllowance + transportationAllowance + otherAllowances;
    const netSalary = grossSalary - gosi.employeeContribution;

    // Display results
    displayResults({
        basicSalary,
        housingAllowance,
        transportationAllowance,
        otherAllowances,
        grossSalary,
        gosiBase,
        employeeGosi: gosi.employeeContribution,
        employerGosi: gosi.employerContribution,
        netSalary,
        employeeType,
        gosiInfo: gosi.rates.description
    });
}

// Display results
function displayResults(data) {
    // Show results section
    const resultsSection = document.getElementById('results');
    resultsSection.classList.remove('hidden');

    // Display income components
    document.getElementById('displayBasicSalary').textContent = formatCurrency(data.basicSalary) + ' SAR';
    document.getElementById('displayHousingAllowance').textContent = formatCurrency(data.housingAllowance) + ' SAR';
    document.getElementById('displayTransportationAllowance').textContent = formatCurrency(data.transportationAllowance) + ' SAR';
    document.getElementById('displayOtherAllowances').textContent = formatCurrency(data.otherAllowances) + ' SAR';
    document.getElementById('displayGrossSalary').textContent = formatCurrency(data.grossSalary) + ' SAR';

    // Display GOSI information
    document.getElementById('displayGosiBase').textContent = formatCurrency(data.gosiBase) + ' SAR';
    document.getElementById('gosiBreakdown').innerHTML = generateGosiBreakdown(data.employeeType, data.gosiBase);
    document.getElementById('displayEmployeeGosi').textContent = formatCurrency(data.employeeGosi) + ' SAR';
    document.getElementById('displayEmployerGosi').textContent = formatCurrency(data.employerGosi) + ' SAR';

    // Display net salary
    document.getElementById('displayNetSalary').textContent = formatCurrency(data.netSalary) + ' SAR';

    // Display GOSI information
    const gosiInfoText = data.gosiInfo + ' ' + generateEmployerGosiInfo(data.employeeType, data.gosiBase);
    document.getElementById('gosiInfo').textContent = gosiInfoText;

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Initialize the calculator
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('salaryForm');
    form.addEventListener('submit', calculateSalary);

    // Add input validation
    const numberInputs = document.querySelectorAll('input[type="number"]');
    numberInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 0) {
                this.value = 0;
            }
        });
    });

    // Recalculate on employee type change if form has been submitted
    document.getElementById('employeeType').addEventListener('change', function() {
        const resultsSection = document.getElementById('results');
        if (!resultsSection.classList.contains('hidden')) {
            calculateSalary(new Event('submit'));
        }
    });
});

// Add print functionality
function printResults() {
    window.print();
}

// Export to PDF functionality (basic implementation)
function exportToPDF() {
    window.print();
}
