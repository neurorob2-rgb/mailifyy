import { useState } from "react";

import {
  Users,
  Search,
  Plus,
  Mail,
  Phone,
  Building2,
  Edit3,
  Trash2,
  X,
  UserPlus,
  Contact,
} from "lucide-react";

function Contacts() {
  const [contacts, setContacts] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("jarvis_contacts") || "[]"
      );
    } catch (error) {
      console.error("Error loading contacts:", error);
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
  });

  const [notification, setNotification] = useState("");

  // Notification
  const showMessage = (message) => {
    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 3000);
  };

  // Update LocalStorage
  const updateContacts = (updatedContacts) => {
    setContacts(updatedContacts);

    localStorage.setItem(
      "jarvis_contacts",
      JSON.stringify(updatedContacts)
    );
  };

  // Open add contact modal
  const openAddModal = () => {
    setEditingId(null);

    setFormData({
      name: "",
      email: "",
      company: "",
      phone: "",
    });

    setShowModal(true);
  };

  // Open edit contact modal
  const openEditModal = (contact) => {
    setEditingId(contact.id);

    setFormData({
      name: contact.name,
      email: contact.email,
      company: contact.company || "",
      phone: contact.phone || "",
    });

    setShowModal(true);
  };

  // Handle form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Save contact
  const handleSave = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();

    if (!name || !email) {
      showMessage("Name and email are required.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      showMessage("Please enter a valid email address.");
      return;
    }

    const duplicate = contacts.some(
      (contact) =>
        contact.email.toLowerCase() === email &&
        contact.id !== editingId
    );

    if (duplicate) {
      showMessage("This email already exists.");
      return;
    }

    const contactData = {
      id: editingId || Date.now().toString(),
      name,
      email,
      company: formData.company.trim(),
      phone: formData.phone.trim(),
      updatedAt: new Date().toISOString(),
    };

    let updatedContacts;

    if (editingId) {
      updatedContacts = contacts.map((contact) =>
        contact.id === editingId ? contactData : contact
      );

      showMessage("Contact updated successfully!");
    } else {
      updatedContacts = [contactData, ...contacts];

      showMessage("Contact added successfully!");
    }

    updateContacts(updatedContacts);
    setShowModal(false);
  };

  // Delete contact
  const deleteContact = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact?"
    );

    if (!confirmed) return;

    const updatedContacts = contacts.filter(
      (contact) => contact.id !== id
    );

    updateContacts(updatedContacts);

    showMessage("Contact deleted successfully!");
  };

  // Search contacts
  const filteredContacts = contacts.filter((contact) => {
    const searchText = search.toLowerCase();

    return (
      contact.name.toLowerCase().includes(searchText) ||
      contact.email.toLowerCase().includes(searchText) ||
      (contact.company || "")
        .toLowerCase()
        .includes(searchText) ||
      (contact.phone || "").includes(searchText)
    );
  });

  // Get initials
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="contacts-page">

      {/* Notification */}
      {notification && (
        <div className="contacts-notification">
          {notification}
        </div>
      )}

      {/* Header */}
      <div className="page-heading">
        <div>
          <span className="page-eyebrow">
            YOUR ADDRESS BOOK
          </span>

          <h1>Contacts</h1>

          <p>
            Manage your people and email connections.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={openAddModal}
        >
          <Plus size={18} />
          Add Contact
        </button>
      </div>

      {/* Stats */}
      <div className="contacts-stats">

        <div className="contacts-stat-card">
          <div className="contacts-stat-icon">
            <Users size={21} />
          </div>

          <div>
            <span>Total Contacts</span>
            <h2>{contacts.length}</h2>
          </div>
        </div>

        <div className="contacts-stat-card">
          <div className="contacts-stat-icon">
            <Building2 size={21} />
          </div>

          <div>
            <span>Companies</span>
            <h2>
              {
                new Set(
                  contacts
                    .map((contact) => contact.company)
                    .filter(Boolean)
                ).size
              }
            </h2>
          </div>
        </div>

        <div className="contacts-stat-card">
          <div className="contacts-stat-icon">
            <Mail size={21} />
          </div>

          <div>
            <span>Email Addresses</span>
            <h2>{contacts.length}</h2>
          </div>
        </div>

      </div>

      {/* Search */}
      <div className="contacts-toolbar">

        <div className="contacts-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search by name, email or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span>
          {filteredContacts.length} Contacts
        </span>

      </div>

      {/* Contact Cards */}
      <div className="contacts-grid">

        {filteredContacts.length > 0 ? (

          filteredContacts.map((contact) => (

            <div
              className="contact-card"
              key={contact.id}
            >

              <div className="contact-card-header">

                <div className="contact-avatar">
                  {getInitials(contact.name)}
                </div>

                <div className="contact-card-actions">

                  <button
                    onClick={() => openEditModal(contact)}
                    title="Edit contact"
                  >
                    <Edit3 size={16} />
                  </button>

                  <button
                    onClick={() => deleteContact(contact.id)}
                    title="Delete contact"
                  >
                    <Trash2 size={16} />
                  </button>

                </div>

              </div>

              <h3>{contact.name}</h3>

              <div className="contact-information">

                <p>
                  <Mail size={15} />
                  {contact.email}
                </p>

                {contact.company && (
                  <p>
                    <Building2 size={15} />
                    {contact.company}
                  </p>
                )}

                {contact.phone && (
                  <p>
                    <Phone size={15} />
                    {contact.phone}
                  </p>
                )}

              </div>

              <a
                href={`mailto:${contact.email}`}
                className="contact-email-button"
              >
                <Mail size={15} />
                Send Email
              </a>

            </div>

          ))

        ) : (

          <div className="contacts-empty">

            <div className="contacts-empty-icon">
              <Contact size={35} />
            </div>

            <h3>
              {search
                ? "No contacts found"
                : "No contacts yet"}
            </h3>

            <p>
              {search
                ? "Try another search keyword."
                : "Start building your address book by adding a contact."}
            </p>

            {!search && (
              <button
                className="primary-button"
                onClick={openAddModal}
              >
                <UserPlus size={17} />
                Add First Contact
              </button>
            )}

          </div>

        )}

      </div>

      {/* ADD / EDIT MODAL */}
      {showModal && (

        <div
          className="contact-modal-overlay"
          onClick={() => setShowModal(false)}
        >

          <div
            className="contact-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="contact-modal-header">

              <div>
                <h2>
                  {editingId
                    ? "Edit Contact"
                    : "Add New Contact"}
                </h2>

                <p>
                  Enter contact information below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>

            </div>

            <form onSubmit={handleSave}>

              <div className="contact-form-group">
                <label>Full Name *</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label>Email Address *</label>

                <input
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label>Company</label>

                <input
                  type="text"
                  name="company"
                  placeholder="Enter company name"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-form-group">
                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-modal-actions">

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  <Plus size={17} />

                  {editingId
                    ? "Update Contact"
                    : "Save Contact"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Contacts;