// server/src/models.js
import mongoose from 'mongoose';
const { Schema } = mongoose;

const UserSchema = new Schema({
    email: { type: String, unique: true, required: true, index: true },
    passwordHash: { type: String, required: true }
}, { timestamps: true });

const ContactSchema = new Schema({
    name: { type: String, required: true },
    phoneE164: { type: String, required: true },
    instagramUsername: { type: String }
}, { timestamps: true });

const WhatsAppGroupSchema = new Schema({
    title: { type: String, required: true },
    inviteLink: { type: String, required: true }
}, { timestamps: true });

const GroupSchema = new Schema({
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    contacts: [{ type: Schema.Types.ObjectId, ref: 'Contact' }],
    whatsappGroups: [{ type: Schema.Types.ObjectId, ref: 'WhatsAppGroup' }]
}, { timestamps: true });

export const User = mongoose.model('User', UserSchema);
export const Contact = mongoose.model('Contact', ContactSchema);
export const WhatsAppGroup = mongoose.model('WhatsAppGroup', WhatsAppGroupSchema);
export const Group = mongoose.model('Group', GroupSchema);
