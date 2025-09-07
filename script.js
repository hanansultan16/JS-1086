// Employee class with getters and setters
class Employee {
    constructor(fatherName, name, idCard, ID, designation, email, phonenumber, address, experience, lead, hobbies, quote, baseSalary, bonus, rent, medical) {
        this._fatherName = fatherName;
        this._name = name;
        this._idCard = idCard;
        this._ID = ID;
        this._designation = designation;
        this._email = email;
        this._phonenumber = phonenumber;
        this._address = address;
        this._experience = experience;
        this._lead = lead;
        this._hobbies = hobbies || '';
        this._quote = quote || '';
        this._baseSalary = baseSalary || 0;
        this._bonus = bonus || 0;
        this._rent = rent || 0;
        this._medical = medical || 0;
    }

    // Getters
    get fatherName() {
        return this._fatherName;
    }

    get name() {
        return this._name;
    }

    get idCard() {
        return this._idCard;
    }

    get ID() {
        return this._ID;
    }

    get designation() {
        return this._designation;
    }

    get email() {
        return this._email;
    }

    get phonenumber() {
        return this._phonenumber;
    }

    get address() {
        return this._address;
    }

    get experience() {
        return this._experience;
    }

    get lead() {
        return this._lead;
    }

    get hobbies() {
        return this._hobbies;
    }

    get quote() {
        return this._quote;
    }

    get baseSalary() {
        return this._baseSalary;
    }

    get bonus() {
        return this._bonus;
    }

    get rent() {
        return this._rent;
    }

    get medical() {
        return this._medical;
    }

    get totalSalary() {
        return this._baseSalary + this._bonus + this._rent + this._medical;
    }

    // Setters
    set fatherName(value) {
        if (typeof value === 'string' && value.trim().length > 0) {
            this._fatherName = value.trim();
        } else {
            throw new Error('Father name must be a non-empty string');
        }
    }

    set name(value) {
        if (typeof value === 'string' && value.trim().length > 0) {
            this._name = value.trim();
        } else {
            throw new Error('Name must be a non-empty string');
        }
    }

    set idCard(value) {
        if (typeof value === 'string' && value.trim().length > 0) {
            this._idCard = value.trim();
        } else {
            throw new Error('ID Card number must be a non-empty string');
        }
    }

    set ID(value) {
        if (typeof value === 'string' && value.trim().length > 0) {
            this._ID = value.trim();
        } else {
            throw new Error('ID must be a non-empty string');
        }
    }

    set designation(value) {
        if (typeof value === 'string' && value.trim().length > 0) {
            this._designation = value.trim();
        } else {
            throw new Error('Designation must be a non-empty string');
        }
    }

    set email(value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (typeof value === 'string' && emailRegex.test(value)) {
            this._email = value.trim();
        } else {
            throw new Error('Please enter a valid email address');
        }
    }

    set phonenumber(value) {
        if (typeof value === 'string' && value.trim().length > 0) {
            this._phonenumber = value.trim();
        } else {
            throw new Error('Phone number must be a non-empty string');
        }
    }

    set address(value) {
        if (typeof value === 'string' && value.trim().length > 0) {
            this._address = value.trim();
        } else {
            throw new Error('Address must be a non-empty string');
        }
    }

    set experience(value) {
        if (typeof value === 'string' && value.trim().length > 0) {
            this._experience = value.trim();
        } else {
            throw new Error('Experience must be a non-empty string');
        }
    }

    set lead(value) {
        if (typeof value === 'string' && value.trim().length > 0) {
            this._lead = value.trim();
        } else {
            throw new Error('Lead must be a non-empty string');
        }
    }

    set hobbies(value) {
        if (typeof value === 'string') {
            this._hobbies = value.trim();
        } else {
            throw new Error('Hobbies must be a string');
        }
    }

    set quote(value) {
        if (typeof value === 'string') {
            this._quote = value.trim();
        } else {
            throw new Error('Quote must be a string');
        }
    }

    set baseSalary(value) {
        const numValue = parseFloat(value);
        if (!isNaN(numValue) && numValue >= 0) {
            this._baseSalary = numValue;
        } else {
            throw new Error('Base salary must be a valid positive number');
        }
    }

    set bonus(value) {
        const numValue = parseFloat(value);
        if (!isNaN(numValue) && numValue >= 0) {
            this._bonus = numValue;
        } else {
            throw new Error('Bonus must be a valid positive number');
        }
    }

    set rent(value) {
        const numValue = parseFloat(value);
        if (!isNaN(numValue) && numValue >= 0) {
            this._rent = numValue;
        } else {
            throw new Error('Rent allowance must be a valid positive number');
        }
    }

    set medical(value) {
        const numValue = parseFloat(value);
        if (!isNaN(numValue) && numValue >= 0) {
            this._medical = numValue;
        } else {
            throw new Error('Medical allowance must be a valid positive number');
        }
    }

    // Method to get employee info as string
    getInfo() {
        return `${this._ID} - ${this._name}, ${this._designation}, Lead: ${this._lead}`;
    }

    // Method to get employee info as object
    toObject() {
        return {
            fatherName: this._fatherName,
            name: this._name,
            idCard: this._idCard,
            ID: this._ID,
            designation: this._designation,
            email: this._email,
            phonenumber: this._phonenumber,
            address: this._address,
            experience: this._experience,
            lead: this._lead,
            hobbies: this._hobbies,
            quote: this._quote,
            baseSalary: this._baseSalary,
            bonus: this._bonus,
            rent: this._rent,
            medical: this._medical,
            totalSalary: this.totalSalary
        };
    }
}

// Initialize empty employees array
let employees = [];

// DOM elements
const employeeForm = document.getElementById('employeeForm');
const employeesList = document.getElementById('employeesList');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

// Function to display employees
function displayEmployees() {
    employeesList.innerHTML = '';
    
    if (employees.length === 0) {
        employeesList.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">No employees found. Add some employees to get started!</p>';
        return;
    }

    employees.forEach((employee, index) => {
        const employeeCard = document.createElement('div');
        employeeCard.className = 'employee-card';
        employeeCard.innerHTML = `
            <div class="employee-info" style="position: relative;">
                <div><strong>Name:</strong> ${employee.name}</div>
                <div><strong>Father Name:</strong> ${employee.fatherName}</div>
                <div><strong>ID Card:</strong> ${employee.idCard}</div>
                <div><strong>Employee ID:</strong> ${employee.ID}</div>
                <div><strong>Designation:</strong> ${employee.designation}</div>
                <div><strong>Email:</strong> ${employee.email}</div>
                <div><strong>Phone:</strong> ${employee.phonenumber}</div>
                <div><strong>Address:</strong> ${employee.address}</div>
                <div><strong>Experience:</strong> ${employee.experience}</div>
                <div><strong>Lead:</strong> ${employee.lead}</div>
                <div><strong>Hobbies:</strong> ${employee.hobbies || 'Not specified'}</div>
                <div><strong>Quote:</strong> ${employee.quote || 'Not specified'}</div>
                <div style="margin-top: 15px; display: flex; justify-content: flex-start;">
                    <button class="btn" onclick="calculateEmployeeSalary(${index})" style="background: linear-gradient(135deg, #17a2b8 0%, #138496 100%); padding: 8px 20px; font-size: 14px; width: 150px; height: 40px; margin: 0; box-sizing: border-box; flex-shrink: 0;">
                        Calculate Salary
                    </button>
                </div>
                <div id="salaryDisplay-${index}" style="margin-top: 10px; padding: 10px; background: #f8f9fa; border-radius: 5px; font-weight: bold; color: #28a745; display: none; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                    <!-- Salary will be displayed here -->
                </div>
            </div>
        `;
        employeesList.appendChild(employeeCard);
    });
}


// Function to show success message
function showSuccessMessage() {
    successMessage.style.display = 'block';
    errorMessage.style.display = 'none';
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);
}

// Function to show error message
function showErrorMessage(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    successMessage.style.display = 'none';
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

// Function to validate form data
function validateFormData(formData) {
    const errors = [];
    
    if (!formData.fatherName.trim()) errors.push('Father name is required');
    if (!formData.name.trim()) errors.push('Name is required');
    if (!formData.idCard.trim()) errors.push('ID Card number is required');
    if (!formData.id.trim()) errors.push('Employee ID is required');
    if (!formData.designation.trim()) errors.push('Designation is required');
    if (!formData.email.trim()) errors.push('Email is required');
    if (!formData.phonenumber.trim()) errors.push('Phone number is required');
    if (!formData.address.trim()) errors.push('Address is required');
    if (!formData.experience.trim()) errors.push('Experience is required');
    if (!formData.lead.trim()) errors.push('Team Lead is required');
    if (!formData.baseSalary || formData.baseSalary <= 0) errors.push('Base salary is required and must be greater than 0');
    
    // Check if ID already exists
    const existingEmployee = employees.find(emp => emp.ID === formData.id.trim());
    if (existingEmployee) {
        errors.push('Employee ID already exists');
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email.trim() && !emailRegex.test(formData.email.trim())) {
        errors.push('Please enter a valid email address');
    }
    
    // Validate salary fields
    if (formData.bonus && (isNaN(formData.bonus) || formData.bonus < 0)) {
        errors.push('Bonus must be a valid positive number');
    }
    if (formData.rent && (isNaN(formData.rent) || formData.rent < 0)) {
        errors.push('Rent allowance must be a valid positive number');
    }
    if (formData.medical && (isNaN(formData.medical) || formData.medical < 0)) {
        errors.push('Medical allowance must be a valid positive number');
    }
    
    return errors;
}

// Function to add new employee
function addEmployee(formData) {
    try {
        const newEmployee = new Employee(
            formData.fatherName.trim(),
            formData.name.trim(),
            formData.idCard.trim(),
            formData.id.trim(),
            formData.designation.trim(),
            formData.email.trim(),
            formData.phonenumber.trim(),
            formData.address.trim(),
            formData.experience.trim(),
            formData.lead.trim(),
            formData.hobbies.trim(),
            formData.quote.trim(),
            parseFloat(formData.baseSalary) || 0,
            parseFloat(formData.bonus) || 0,
            parseFloat(formData.rent) || 0,
            parseFloat(formData.medical) || 0
        );
        
        employees.push(newEmployee);
        return true;
    } catch (error) {
        console.error('Error creating employee:', error);
        return false;
    }
}

// Function to clear form
function clearForm() {
    employeeForm.reset();
}


// Function to calculate and display individual employee salary
function calculateEmployeeSalary(employeeIndex) {
    if (employeeIndex >= 0 && employeeIndex < employees.length) {
        const employee = employees[employeeIndex];
        const totalSalary = employee.totalSalary;
        
        // Get the salary display element for this employee
        const salaryDisplay = document.getElementById(`salaryDisplay-${employeeIndex}`);
        
        // Show the salary breakdown
        salaryDisplay.innerHTML = `
            <div style="text-align: left;">
                <div style="font-size: 16px; margin-bottom: 8px; color: #333;">${employee.name}'s Salary Breakdown</div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 5px; font-size: 14px; margin-bottom: 10px;">
                    <div><strong>Base Salary:</strong> $${employee.baseSalary.toFixed(2)}</div>
                    <div><strong>Bonus:</strong> $${employee.bonus.toFixed(2)}</div>
                    <div><strong>Rent Allowance:</strong> $${employee.rent.toFixed(2)}</div>
                    <div><strong>Medical Allowance:</strong> $${employee.medical.toFixed(2)}</div>
                </div>
                <div style="font-size: 18px; color: #28a745; border-top: 2px solid #28a745; padding-top: 8px;">
                    <strong>Total Salary: $${totalSalary.toFixed(2)}</strong>
                </div>
            </div>
        `;
        
        // Show the salary display
        salaryDisplay.style.display = 'block';
        
        // Scroll to the employee card to show the result
        salaryDisplay.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Event listener for form submission
employeeForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const experienceValue = document.getElementById('experience').value;
    const formData = {
        fatherName: document.getElementById('fatherName').value,
        name: document.getElementById('name').value,
        idCard: document.getElementById('idCard').value,
        id: document.getElementById('id').value,
        designation: document.getElementById('designation').value,
        email: document.getElementById('email').value,
        phonenumber: document.getElementById('phonenumber').value,
        address: document.getElementById('address').value,
        experience: experienceValue ? `${experienceValue} Years` : '',
        lead: document.getElementById('lead').value,
        hobbies: document.getElementById('hobbies').value,
        quote: document.getElementById('quote').value,
        baseSalary: document.getElementById('baseSalary').value,
        bonus: document.getElementById('bonus').value,
        rent: document.getElementById('rent').value,
        medical: document.getElementById('medical').value
    };
    
    // Validate form data
    const validationErrors = validateFormData(formData);
    if (validationErrors.length > 0) {
        showErrorMessage(validationErrors.join(', '));
        return;
    }
    
    // Add employee
    const success = addEmployee(formData);
    if (success) {
        showSuccessMessage();
        clearForm();
        displayEmployees();
    } else {
        showErrorMessage('Failed to add employee. Please try again.');
    }
});

// Removed form salary calculation - now only calculates individual employee salaries

// Event listener for experience field to add "Years" suffix
document.getElementById('experience').addEventListener('blur', function() {
    const value = this.value;
    if (value && !isNaN(value) && value > 0) {
        // Store the numeric value for form submission
        this.setAttribute('data-numeric-value', value);
    }
});

// Function to display all employee IDs (as requested in original code)
function displayEmployeeIDs() {
    console.log('Employee IDs:');
    for (let i = 0; i < employees.length; i++) {
        console.log(employees[i].ID);
    }
}

// Function to display all employee info (as requested in original code)
function displayEmployeeInfo() {
    console.log('Employee Information:');
    for (let emp of employees) {
        console.log(`${emp.ID} - ${emp.name}, ${emp.designation}, Lead: ${emp.lead}`);
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    displayEmployees();
    
    // Display initial data in console as per original requirements
    displayEmployeeIDs();
    displayEmployeeInfo();
});

// Additional utility functions for external use
window.EmployeeManager = {
    addEmployee: function(name, id, designation, email, phone, experience, lead) {
        const formData = { name, id, designation, email, phonenumber: phone, experience, lead };
        const validationErrors = validateFormData(formData);
        if (validationErrors.length > 0) {
            throw new Error(validationErrors.join(', '));
        }
        return addEmployee(formData);
    },
    
    getEmployees: function() {
        return employees.map(emp => emp.toObject());
    },
    
    getEmployeeById: function(id) {
        const employee = employees.find(emp => emp.ID === id);
        return employee ? employee.toObject() : null;
    },
    
    getEmployeesByLead: function(leadName) {
        return employees.filter(emp => emp.lead === leadName).map(emp => emp.toObject());
    },
    
    updateEmployee: function(id, updates) {
        const employeeIndex = employees.findIndex(emp => emp.ID === id);
        if (employeeIndex === -1) {
            throw new Error('Employee not found');
        }
        
        const employee = employees[employeeIndex];
        Object.keys(updates).forEach(key => {
            if (employee[`_${key}`] !== undefined) {
                employee[key] = updates[key];
            }
        });
        
        displayEmployees();
        return true;
    },
    
    deleteEmployee: function(id) {
        const employeeIndex = employees.findIndex(emp => emp.ID === id);
        if (employeeIndex === -1) {
            throw new Error('Employee not found');
        }
        
        employees.splice(employeeIndex, 1);
        displayEmployees();
        return true;
    }
};
