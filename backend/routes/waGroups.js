// server/src/routes/waGroups.js
import { Router } from 'express';
import { WhatsAppGroup, User } from '../models.js';

const router = Router();

// List current user's WhatsApp groups (populated)
router.get('/', async (req, res) => {
    const user = await User.findById(req.user.sub).populate('whatsappGroups');
    return res.json(user?.whatsappGroups || []);
});

// Create a WA group link and link to user
router.post('/', async (req, res) => {
    const group = await WhatsAppGroup.create(req.body || {});
    await User.findByIdAndUpdate(req.user.sub, { $addToSet: { whatsappGroups: group._id } });
    return res.status(201).json(group);
});

// Update only if belongs to user
router.put('/:id', async (req, res) => {
    const gid = req.params.id;
    const owns = await User.exists({ _id: req.user.sub, whatsappGroups: gid });
    if (!owns) return res.status(403).json({ error: 'Forbidden' });
    const updated = await WhatsAppGroup.findByIdAndUpdate(gid, req.body || {}, { new: true });
    return updated ? res.json(updated) : res.status(404).json({ error: 'Not found' });
});

// Delete and unlink
router.delete('/:id', async (req, res) => {
    const gid = req.params.id;
    const owns = await User.exists({ _id: req.user.sub, whatsappGroups: gid });
    if (!owns) return res.status(403).json({ error: 'Forbidden' });
    await User.findByIdAndUpdate(req.user.sub, { $pull: { whatsappGroups: gid } });
    await WhatsAppGroup.findByIdAndDelete(gid);
    return res.json({ ok: true });
});

export default router;
