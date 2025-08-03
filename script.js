const API_URL = "https://jsonplaceholder.typicode.com/users";
let contacts = [];

// Fetch all contacts on page load
async function fetchContacts() {
  try {
    const response = await fetch(API_URL);
    contacts = await response.json();
    displayContacts(contacts);
  } catch (error) {
    console.error("Error fetching contacts:", error);
  }
}

// Display contacts in the list
function displayContacts(contactArray) {
  const list = document.getElementById("contactList");
  list.innerHTML = "";
  contactArray.forEach(contact => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${contact.name} - ${contact.phone}
      <div>
        <button onclick="editContact(${contact.id})">Edit</button>
        <button onclick="deleteContact(${contact.id})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

// Save (Add or Update) contact
function saveContact() {
  const id = document.getElementById("contactId").value;
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  if (!name || !phone) {
    alert("Please enter name and phone");
    return;
  }

  if (id) {
    // Update existing
    const index = contacts.findIndex(c => c.id == id);
    contacts[index] = { id: Number(id), name, phone };
  } else {
    // Add new
    const newId = contacts.length ? Math.max(...contacts.map(c => c.id)) + 1 : 1;
    contacts.push({ id: newId, name, phone });
  }

  displayContacts(contacts);
  clearForm();
}

// Edit contact
function editContact(id) {
  const contact = contacts.find(c => c.id == id);
  document.getElementById("contactId").value = contact.id;
  document.getElementById("name").value = contact.name;
  document.getElementById("phone").value = contact.phone;
}

// Delete contact
function deleteContact(id) {
  contacts = contacts.filter(c => c.id !== id);
  displayContacts(contacts);
}

// Search contacts
function searchContacts() {
  const query = document.getElementById("search").value.toLowerCase();
  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(query) || c.phone.includes(query)
  );
  displayContacts(filtered);
}

// Clear form
function clearForm() {
  document.getElementById("contactId").value = "";
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
}

// Load contacts initially
fetchContacts();
