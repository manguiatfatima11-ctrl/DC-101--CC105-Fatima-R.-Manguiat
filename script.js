document.getElementById('studentForm').addEventListener('submit', function(e){
    e.preventDefault();
    let name = document.getElementById('name').value.trim();
    let course = document.getElementById('course').value.trim();
    let year = document.getElementById('year').value;

    if (!name || !course || !year) {
        return;
    }

    let tbody = document.getElementById('studentTableBody');
    let row = tbody.insertRow();
    row.className = 'new-row';
    
    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = course;
    row.insertCell(2).innerHTML = year;
    
    // Add delete button
    let actionCell = row.insertCell(3);
    let deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-delete';
    deleteBtn.textContent = '🗑️ Delete';
    deleteBtn.onclick = function() {
        row.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            row.remove();
            updateStudentCount();
        }, 300);
    };
    actionCell.appendChild(deleteBtn);

    // Update student count
    updateStudentCount();

    // Reset form with animation
    this.reset();
    
    // Add success feedback
    let btn = this.querySelector('button');
    let originalText = btn.innerHTML;
    btn.innerHTML = '✅ Added!';
    btn.style.background = 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 2000);
});

function updateStudentCount() {
    let count = document.getElementById('studentTableBody').rows.length;
    document.getElementById('studentCount').textContent = 
        count === 1 ? '1 student' : `${count} students`;
}

// Add fadeOut animation to CSS dynamically
let style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(20px);
        }
    }
`;
document.head.appendChild(style);
