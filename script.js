let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

const modal = document.getElementById("modal");
const addBtn = document.getElementById("addBtn");
const closeBtn = document.getElementById("closeBtn");
const saveBtn = document.getElementById("saveBtn");
const contactList = document.getElementById("contactList");
const search = document.getElementById("search");

addBtn.onclick = () => modal.style.display = "flex";
closeBtn.onclick = () => modal.style.display = "none";

function renderContacts(data) {
  contactList.innerHTML = "";

  data.forEach((c, index) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${c.name}</h3>
      <p>${c.phone}</p>
      <p>${c.email}</p>
      <p>${c.category}</p>
      <button onclick="deleteContact(${index})">Delete</button>
    `;

    contactList.appendChild(card);
  });
}

saveBtn.onclick = () => {
  const contact = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    category: document.getElementById("category").value
  };

  contacts.push(contact);
  localStorage.setItem("contacts", JSON.stringify(contacts));

  modal.style.display = "none";
  renderContacts(contacts);
};

function deleteContact(index) {
  contacts.splice(index, 1);
  localStorage.setItem("contacts", JSON.stringify(contacts));
  renderContacts(contacts);
}

search.oninput = () => {
  const value = search.value.toLowerCase();
  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(value)
  );
  renderContacts(filtered);
};

renderContacts(contacts);