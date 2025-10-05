// client/src/hooks/useGroups.js
import { useEffect, useState, useCallback } from 'react';
import { api } from '../api';

export function useGroups() {
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = useCallback(async () => {
        setLoading(true);
        const { data } = await api.get('/groups');
        setGroups(data);
        setLoading(false);
    }, []);

    useEffect(() => { load(); }, [load]);

    const addGroup = async (name) => {
        const { data } = await api.post('/groups', { name });
        setGroups(prev => [data, ...prev]);
    };
    const updateGroup = async (id, updates) => {
        const { data } = await api.put(`/groups/${id}`, updates);
        setGroups(prev => prev.map(g => g._id === id ? data : g));
    };
    const deleteGroup = async (id) => {
        await api.delete(`/groups/${id}`);
        setGroups(prev => prev.filter(g => g._id !== id));
    };

    const addContact = async (groupId, contact) => {
        await api.post(`/groups/${groupId}/contacts`, {
            name: contact.name,
            phoneE164: contact.phoneNumber,
            instagramUsername: contact.instagramUsername || ''
        });
        await load();
    };
    const updateContact = async (groupId, contactId, changes) => {
        await api.put(`/groups/${groupId}/contacts/${contactId}`, {
            name: changes.name,
            phoneE164: changes.phoneNumber,
            instagramUsername: changes.instagramUsername || ''
        });
        await load();
    };
    const deleteContact = async (groupId, contactId) => {
        await api.delete(`/groups/${groupId}/contacts/${contactId}`);
        await load();
    };

    const addWhatsAppGroup = async (groupId, { name, link }) => {
        await api.post(`/groups/${groupId}/wa`, { title: name, inviteLink: link });
        await load();
    };
    const deleteWhatsAppGroup = async (groupId, waId) => {
        await api.delete(`/groups/${groupId}/wa/${waId}`);
        await load();
    };

    return { groups, loading, addGroup, updateGroup, deleteGroup, addContact, updateContact, deleteContact, addWhatsAppGroup, deleteWhatsAppGroup };
}
