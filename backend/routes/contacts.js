// server/src/routes/contacts.js
import { Router } from 'express';
import { Contact, User } from '../models.js';

const router = Router();

// List current user's contacts (populated)
router.get('/', async (req, res) => {
    const user = await User.findById(req.user.sub).populate('contacts');
    return res.json(user?.contacts || []);
});

// Create a contact and link to user
router.post('/', async (req, res) => {
    const body = req.body || {};
    body.phoneE164 = (body.phoneE164 || '').replace(/\D/g, '');
    const contact = await Contact.create(body);
    await User.findByIdAndUpdate(req.user.sub, { $addToSet: { contacts: contact._id } });
    return res.status(201).json(contact);
});

// Update only if the contact belongs to the user
router.put('/:id', async (req, res) => {
    const contactId = req.params.id;
    const owns = await User.exists({ _id: req.user.sub, contacts: contactId });
    if (!owns) return res.status(403).json({ error: 'Forbidden' });
    const body = req.body || {};
    if (body.phoneE164) body.phoneE164 = body.phoneE164.replace(/\D/g, '');
    const updated = await Contact.findByIdAndUpdate(contactId, body, { new: true });
    return updated ? res.json(updated) : res.status(404).json({ error: 'Not found' });
});

// Delete contact (and unlink)
router.delete('/:id', async (req, res) => {
    const contactId = req.params.id;
    const owns = await User.exists({ _id: req.user.sub, contacts: contactId });
    if (!owns) return res.status(403).json({ error: 'Forbidden' });
    await User.findByIdAndUpdate(req.user.sub, { $pull: { contacts: contactId } });
    await Contact.findByIdAndDelete(contactId);
    return res.json({ ok: true });
});

export default router;
