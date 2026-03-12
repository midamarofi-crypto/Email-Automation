// --- WEEK 4
let emails = []; 
let currentPage = 1;
const pageSize = 3; 

// --- WEEK 3
const sendBtn = document.getElementById('btnSend');
const feedback = document.getElementById('feedback');
const emailList = document.getElementById('emailList');
const searchInput = document.getElementById('searchInput');

// --- WEEK 3
class Email {
    constructor(to, subject, content) {
        this.id = Date.now(); 
        this.to = to;
        this.subject = subject;
        this.content = content;
    }
}

// --- WEEK 5
const createEmail = () => {
    const to = document.getElementById('emailTo').value;
    const sub = document.getElementById('emailSub').value;
    const msg = document.getElementById('emailMsg').value;

    if (!to.includes('@')) {
        updateStatus("Invalid Email Format!", "red");
        return;
    }

    const newMail = new Email(to, sub, msg);
    
    updateStatus("Sending...", "orange");
    new Promise((resolve) => {
        setTimeout(() => {
            emails.unshift(newMail); 
            resolve("Success: Saved to History!");
        }, 1000);
    }).then(res => {
        updateStatus(res, "green");
        renderUI();
        clearInputs();
    });
};

const renderUI = (data = emails) => {
    emailList.innerHTML = "";
    
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    const paginatedItems = data.slice(start, end);

    paginatedItems.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div><strong>${item.to}</strong><br><small>${item.subject}</small></div>
            <button class="del-btn" onclick="deleteEmail(${item.id})">Delete</button>
        `;
        emailList.appendChild(li);
    });

document.getElementById('pageNumber').innerText = "Page " + currentPage;};

window.deleteEmail = (id) => {
    
    if (confirm("Do you want to delete this record?")) {
        emails = emails.filter(e => e.id !== id); 
        renderUI();
    }
};


searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = emails.filter(m => 
        m.to.toLowerCase().includes(term) || m.subject.toLowerCase().includes(term)
    );
    currentPage = 1;
    renderUI(filtered);
});

const updateStatus = (txt, col) => {
    feedback.innerText = txt;
    feedback.style.color = col;
};

const clearInputs = () => {
    document.getElementById('emailTo').value = "";
    document.getElementById('emailSub').value = "";
    document.getElementById('emailMsg').value = "";
};

window.changePage = (dir) => {
    if (dir === 'next' && (currentPage * pageSize) < emails.length) currentPage++;
    if (dir === 'prev' && currentPage > 1) currentPage--;
    renderUI();
};

sendBtn.addEventListener('click', createEmail);