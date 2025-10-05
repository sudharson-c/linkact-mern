// client/src/routes/Contacts.jsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchContacts,
  addContact,
  updateContact,
  removeContact,
} from "../store/contactsSlice";

function waLink(phone, text = "") {
  const digits = (phone || "").replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

function igLink(username) {
  return `https://instagram.com/${encodeURIComponent(username)}`;
}

export default function Contacts() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.contacts.items);
  const [form, setForm] = useState({
    name: "",
    phoneE164: "",
    instagramUsername: "",
  });

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  const onAdd = async (e) => {
    e.preventDefault();
    await dispatch(addContact(form));
    setForm({ name: "", phoneE164: "", instagramUsername: "" });
  };

  const onEdit = async (id) => {
    const name = prompt("New name?");
    if (name) await dispatch(updateContact({ id, changes: { name } }));
  };

  return (
    <div>
      <h2>Contacts</h2>
      <form
        onSubmit={onAdd}
        style={{ display: "flex", gap: 8, marginBottom: 12 }}
      >
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Phone (digits only)"
          value={form.phoneE164}
          onChange={(e) => setForm({ ...form, phoneE164: e.target.value })}
        />
        <input
          placeholder="Instagram username"
          value={form.instagramUsername}
          onChange={(e) =>
            setForm({ ...form, instagramUsername: e.target.value })
          }
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {items.map((c) => (
          <li
            key={c._id}
            style={{
              display: "flex",
              gap: 8,
              alignItems: "center",
              marginBottom: 6,
            }}
          >
            <span>
              {c.name} — {c.phoneE164}
            </span>
            <a
              href={waLink(c.phoneE164, "Hi")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            {c.instagramUsername && (
              <a
                href={igLink(c.instagramUsername)}
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            )}
            <button onClick={() => onEdit(c._id)}>Rename</button>
            <button onClick={() => dispatch(removeContact(c._id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
