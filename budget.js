// Get form and input elements
const budget = document.querySelector('#budget');
const incomeList = document.querySelector('#incomeList');
const expenseList = document.querySelector('#expenseList');

let transactions = [
    { id: 1, name: 'กยศ', amount: 3000, type: 'รายรับ', date: '2026-08-01' },
    { id: 2, name: 'ค่าอาหาร', amount: 80, type: 'รายจ่าย', date: '2026-08-02' },
    { id: 3, name: 'ค่าน้ำมัน', amount: 40, type: 'รายจ่าย', date: '2026-08-02' },
    { id: 4, name: 'ถูกหวย', amount: 200, type: 'รายรับ', date: '2026-08-03' },
    { id: 5, name: 'ข้าวราดแกง', amount: 50, type: 'รายจ่าย', date: '2026-08-03' }
];

console.log('Transactions เริ่มต้น:', transactions);

budget.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission

    // Get form values
    const name = document.querySelector('#item').value.trim();
    const amount = Number(document.querySelector('#amount').value);
    const date = document.querySelector('#date').value;
    const time = document.querySelector('#time').value;

    // get the selected type of expense
    const type = document.querySelector('input[name="type"]:checked').value;

    console.log('Item:', name);
    console.log('Amount:', amount);
    console.log('Date:', date);
    console.log('Time:', time);
    console.log('Type:', type);

    // ===== เพิ่ม Validation ตรงนี้ =====
    if (name === "") {
        alert("กรุณากรอกชื่อรายการ");
        return; // หยุดการทำงาน ไม่เพิ่มข้อมูล
    }

    // จำนวนเงินต้องมากกว่า 0
    if (amount <= 0) {
        alert("กรุณากรอกจำนวนเงินให้มากกว่า 0");
        return; // หยุดการทำงาน ไม่เพิ่มข้อมูล
    }
    // ===================================

    const budgetData = {
        id: transactions.length + 1,
        name: name,
        amount: amount,
        date: date,
        time: time,
        type: type
    };

    // budgetData -> Array
    transactions.push(budgetData);
    console.log('Transactions:', transactions);

    renderTransactions();   // <- render ใหม่ทุกครั้งที่ submit
    updateSummary();
    budget.reset();         // <- เคลียร์ฟอร์มหลัง submit เสร็จ
});

// ฟังก์ชันแสดงรายการบนหน้าเว็บ
function renderTransactions() {
  incomeList.innerHTML = "";
  expenseList.innerHTML = "";

  transactions.forEach(function (transaction) {
    const listItem = document.createElement("li");
    
    // แสดงวันที่ถ้ามีข้อมูล
    const dateStr = transaction.date ? `[${transaction.date}] ` : '';
    listItem.textContent = `${dateStr}${transaction.name}: ${transaction.amount} บาท `;

    // ข้อ 1: แสดงสีเขียวสำหรับรายรับ และสีแดงสำหรับรายจ่าย
    if (transaction.type === "รายรับ") {
      listItem.style.color = "green";
      incomeList.appendChild(listItem);
    } else {
      listItem.style.color = "red";
      expenseList.appendChild(listItem);
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "ลบ";
    deleteBtn.style.marginLeft = "8px";

    // กำหนดการทำงานเมื่อกดปุ่มลบ
    deleteBtn.addEventListener("click", function () {
      deleteTransaction(transaction.id);
    });

    listItem.appendChild(deleteBtn);   // <- เพิ่มปุ่มเข้าไปใน li
  });
}

// สรุปยอดรวมรายรับ รายจ่าย และยอดคงเหลือ
function updateSummary() {
    const incomeTotal = transactions
        .filter(function (transaction) {
            return transaction.type === 'รายรับ';
        })
        .reduce(function (sum, transaction) {
            return sum + transaction.amount;
        }, 0);

    const expenseTotal = transactions
        .filter(function (transaction) {
            return transaction.type === 'รายจ่าย';
        })
        .reduce(function (sum, transaction) {
            return sum + transaction.amount;
        }, 0);

    const balance = incomeTotal - expenseTotal;

    document.querySelector('#totalIncome').textContent = `ยอดรวมรายรับ: ${incomeTotal} บาท`;
    document.querySelector('#totalExpense').textContent = `ยอดรวมรายจ่าย: ${expenseTotal} บาท`;

    // ข้อ 9: แสดงยอดคงเหลือติดลบด้วยข้อความเตือน
    const balanceElement = document.querySelector('#balance');
    if (balance < 0) {
        balanceElement.textContent = `ยอดคงเหลือ: ${balance} บาท ⚠️ (คำเตือน: ยอดคงเหลือติดลบ!)`;
        balanceElement.style.color = 'red';
        balanceElement.style.fontWeight = 'bold';
    } else {
        balanceElement.textContent = `ยอดคงเหลือ: ${balance} บาท`;
        balanceElement.style.color = 'black';
        balanceElement.style.fontWeight = 'normal';
    }
}

// ส่วนที่ 7: ฟังก์ชันลบรายการ
function deleteTransaction(id) {
    transactions = transactions.filter(function (transaction) {
        return transaction.id !== id;
    });

    renderTransactions();
    updateSummary();
}

// เรียกตอนโหลดหน้าเว็บครั้งแรก
renderTransactions();      // <- เรียกตอนโหลดหน้าเว็บครั้งแรก เพื่อโชว์ 5 รายการตั้งต้น
updateSummary();