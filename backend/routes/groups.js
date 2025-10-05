// server/src/routes/groups.js
import { Router } from 'express';
import { Group, Contact, WhatsAppGroup } from '../models.js';
import { authRequired } from '../middleware/authRequired.js';

const router = Router();

router.use(authRequired);

// list groups for current user
router.get('/', async (req, res) => {
    const groups = await Group.find({ owner: req.user.sub })
        .sort({ createdAt: -1 })
        .populate('contacts')
        .populate('whatsappGroups');
    res.json(groups);
});

// create group WITH owner
router.post('/', async (req, res) => {
    const name = (req.body?.name || '').toString().trim();
    const group = await Group.create({ owner: req.user.sub, name, contacts: [], whatsappGroups: [] });
    const fresh = await Group.findById(group._id).populate('contacts').populate('whatsappGroups');
    res.status(201).json(fresh);
});

// PUT /api/groups/:id -> rename/update
router.put('/:id', async (req, res) => {
    const upd = await Group.findByIdAndUpdate(req.params.id, { name: req.body?.name }, { new: true })
        .populate('contacts').populate('whatsappGroups');
    upd ? res.json(upd) : res.status(404).json({ error: 'Not found' });
});

// DELETE /api/groups/:id -> delete and cascade child docs
router.delete('/:id', async (req, res) => {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ error: 'Not found' });
    await Contact.deleteMany({ _id: { $in: group.contacts } });
    await WhatsAppGroup.deleteMany({ _id: { $in: group.whatsappGroups } });
    await group.deleteOne();
    res.json({ ok: true });
});

// POST /api/groups/:id/contacts -> create contact and link
router.post('/:id/contacts', async (req, res) => {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });
    const { name, phoneE164, instagramUsername } = req.body || {};
    const digits = (phoneE164 || '').replace(/\D/g, '');
    const c = await Contact.create({ name, phoneE164: digits, instagramUsername });
    group.contacts.push(c._id);
    await group.save();
    const fresh = await Group.findById(group._id).populate('contacts').populate('whatsappGroups');
    res.status(201).json({ contact: c, group: fresh });
});

// PUT /api/groups/:gid/contacts/:cid -> update contact
router.put('/:gid/contacts/:cid', async (req, res) => {
    const group = await Group.exists({ _id: req.params.gid, contacts: req.params.cid });
    if (!group) return res.status(404).json({ error: 'Not found' });
    const body = req.body || {};
    if (body.phoneE164) body.phoneE164 = body.phoneE164.replace(/\D/g, '');
    const c = await Contact.findByIdAndUpdate(req.params.cid, body, { new: true });
    c ? res.json(c) : res.status(404).json({ error: 'Not found' });
});

// DELETE /api/groups/:gid/contacts/:cid -> unlink + delete contact
router.delete('/:gid/contacts/:cid', async (req, res) => {
    await Group.findByIdAndUpdate(req.params.gid, { $pull: { contacts: req.params.cid } });
    await Contact.findByIdAndDelete(req.params.cid);
    res.json({ ok: true });
});

// POST /api/groups/:id/wa -> link WhatsApp group (create & push)
router.post('/:id/wa', async (req, res) => {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });
    const wg = await WhatsAppGroup.create({ title: req.body?.title, inviteLink: req.body?.inviteLink });
    group.whatsappGroups.push(wg._id);
    await group.save();
    const fresh = await Group.findById(group._id).populate('contacts').populate('whatsappGroups');
    res.status(201).json({ wa: wg, group: fresh });
});

// PUT /api/groups/:gid/wa/:wid -> update WhatsApp group
router.put('/:gid/wa/:wid', async (req, res) => {
    const group = await Group.exists({ _id: req.params.gid, whatsappGroups: req.params.wid });
    if (!group) return res.status(404).json({ error: 'Not found' });
    const wg = await WhatsAppGroup.findByIdAndUpdate(req.params.wid, req.body || {}, { new: true });
    wg ? res.json(wg) : res.status(404).json({ error: 'Not found' });
});

// DELETE /api/groups/:gid/wa/:wid -> unlink + delete WhatsApp group
router.delete('/:gid/wa/:wid', async (req, res) => {
    await Group.findByIdAndUpdate(req.params.gid, { $pull: { whatsappGroups: req.params.wid } });
    await WhatsAppGroup.findByIdAndDelete(req.params.wid);
    res.json({ ok: true });
});

export default router;
