import { AuditLog } from '../models/AuditLog.js';
import { logger } from '../utils/logger.js';

export const auditLogger = (resource) => {
  return async (req, res, next) => {
    // Only log write operations
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
      const originalSend = res.send;
      
      res.send = function (body) {
        // Run asynchronously without blocking the response
        try {
          let resourceId = null;
          if (req.params.id) resourceId = req.params.id;
          else if (body) {
            try {
              const parsed = JSON.parse(body);
              resourceId = parsed._id || parsed.id;
            } catch (e) {
              // Not JSON or no ID
            }
          }

          let action = 'CREATE';
          if (req.method === 'PUT' || req.method === 'PATCH') action = 'UPDATE';
          if (req.method === 'DELETE') action = 'DELETE';

          AuditLog.create({
            user_id: req.user ? req.user._id : null,
            action,
            resource,
            resource_id: resourceId,
            details: req.body,
            ip_address: req.ip || req.connection.remoteAddress
          }).catch(err => logger.error('Audit log failed', { err: err.message }));
        } catch (err) {
          logger.error('Audit log wrapper failed', { err: err.message });
        }
        
        return originalSend.call(this, body);
      };
    }
    next();
  };
};
