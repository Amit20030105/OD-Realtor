import { Request, Response } from 'express';
import { Model } from 'mongoose';
import { isValidObjectId, sanitizePayload } from './security';

/**
 * Creates standard hardened CRUD handlers for simple admin-managed collections.
 */
export function createCrudController(model: Model<any>, resourceName: string) {
  return {
    getAll: async (_req: Request, res: Response) => {
      try {
        const docs = await model.find().sort({ createdAt: -1 }).select('-__v').lean();
        res.json(docs);
      } catch {
        res.status(500).json({ success: false, error: `Failed to fetch ${resourceName}` });
      }
    },

    create: async (req: Request, res: Response) => {
      try {
        const payload = sanitizePayload(req.body);
        const doc = new model(payload);
        await doc.save();
        res.status(201).json(doc);
      } catch (err: any) {
        res.status(400).json({ success: false, error: err.message || `Failed to create ${resourceName}` });
      }
    },

    update: async (req: Request, res: Response) => {
      try {
        const id = req.params.id;
        if (!isValidObjectId(id)) {
          return res.status(400).json({ success: false, error: 'Invalid ID' });
        }
        const payload = sanitizePayload(req.body);
        const doc = await model.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
        if (!doc) {
          return res.status(404).json({ success: false, error: `${resourceName} not found` });
        }
        res.json(doc);
      } catch (err: any) {
        res.status(400).json({ success: false, error: err.message || `Failed to update ${resourceName}` });
      }
    },

    remove: async (req: Request, res: Response) => {
      try {
        const id = req.params.id;
        if (!isValidObjectId(id)) {
          return res.status(400).json({ success: false, error: 'Invalid ID' });
        }
        const doc = await model.findByIdAndDelete(id);
        if (!doc) {
          return res.status(404).json({ success: false, error: `${resourceName} not found` });
        }
        res.json({ success: true });
      } catch {
        res.status(400).json({ success: false, error: `Failed to delete ${resourceName}` });
      }
    },
  };
}
