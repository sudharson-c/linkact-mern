// client/src/routes/WAGroups.jsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGroups, addGroup, updateGroup } from "../store/groupsSlice";

export default function WAGroups() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.groups.items);
  const [form, setForm] = useState({ title: "", inviteLink: "" });

  useEffect(() => {
    dispatch(fetchGroups());
  }, [dispatch]);

  const onAdd = async (e) => {
    e.preventDefault();
    await dispatch(addGroup(form));
    setForm({ title: "", inviteLink: "" });
  };

  const onEdit = async (id) => {
    const title = prompt("New title?");
    if (title) await dispatch(updateGroup({ id, changes: { title } }));
  };

  return (
    <div>
      <h2>WhatsApp Groups</h2>
      <form
        onSubmit={onAdd}
        style={{ display: "flex", gap: 8, marginBottom: 12 }}
      >
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Invite link"
          value={form.inviteLink}
          onChange={(e) => setForm({ ...form, inviteLink: e.target.value })}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {items.map((g) => (
          <li
            key={g._id}
            style={{
              display: "flex",
              gap: 8,
              alignItems: "center",
              marginBottom: 6,
            }}
          >
            <span>{g.title}</span>
            <a href={g.inviteLink} target="_blank" rel="noreferrer">
              Open
            </a>
            <button onClick={() => onEdit(g._id)}>Rename</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
