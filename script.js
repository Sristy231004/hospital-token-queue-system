
class PatientQueue {
    constructor() {
        this.queue = []; 
        this.head = 0;   
    }

   
    enqueue(patient) {
        this.queue.push(patient);
    }

    dequeue() {
        if (this.isEmpty()) return null;
        const patient = this.queue[this.head];
        this.head++;
        return patient;
    }

   
    linearSearch(token) {
        for (let i = this.head; i < this.queue.length; i++) {
            if (this.queue[i].token === token) {
                return this.queue[i].name;
            }
        }
        return null;
    }

    isEmpty() {
        return this.head === this.queue.length;
    }

    getWaitingList() {
        return this.queue.slice(this.head);
    }
}


const hospitalQueue = new PatientQueue();
let tokenCounter = 1;


function issueToken() {
    const nameInput = document.getElementById('patientName');
    const name = nameInput.value.trim();

    if (name === "") {
        alert("Please enter a name");
        return;
    }

    const patient = { name: name, token: tokenCounter++ };
    hospitalQueue.enqueue(patient);
    nameInput.value = ""; 
    render();
}

function servePatient() {
    const nextPatient = hospitalQueue.dequeue();
    const display = document.getElementById('nowServing');
    
    if (nextPatient) {
        display.innerText = `Token #${nextPatient.token}: ${nextPatient.name}`;
    } else {
        display.innerText = "No patients waiting";
    }
    render();
}

function searchPatient() {
    const tokenToFind = parseInt(document.getElementById('searchToken').value);
    const resultMsg = document.getElementById('searchResult');
    
    const foundName = hospitalQueue.linearSearch(tokenToFind);
    
    if (foundName) {
        resultMsg.innerText = `Result: Patient ${foundName} is in queue.`;
        resultMsg.style.color = "blue";
    } else {
        resultMsg.innerText = "Token not found in waiting list.";
        resultMsg.style.color = "red";
    }
}


function render() {
    const listUI = document.getElementById('waitingList');
    listUI.innerHTML = ""; 

    const waiting = hospitalQueue.getWaitingList();
    waiting.forEach(p => {
        const li = document.createElement('li');
        li.innerText = `Token #${p.token} - ${p.name}`;
        listUI.appendChild(li);
    });
}