import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    action: { type: String, required: true }, // e.g., 'CREATE', 'UPDATE', 'DELETE'
    resource: { type: String, required: true }, // e.g., 'Token', 'Appointment'
    resource_id: { type: mongoose.Schema.Types.ObjectId },
    details: { type: mongoose.Schema.Types.Mixed },
    ip_address: { type: String }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

auditLogSchema.index({ user_id: 1, resource: 1, createdAt: -1 });

export const AuditLog = mongoose.model('AuditLog', auditLogSchema);
