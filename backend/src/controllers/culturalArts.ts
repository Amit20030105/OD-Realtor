import { Request, Response } from 'express';
import CulturalArt from '../models/CulturalArt';
import { bump } from '../middleware/cache';
import { isValidObjectId, sanitizePayload } from '../utils/security';

export const getAll = async (req: Request, res: Response) => {
  try {
    const { brand, activeOnly } = req.query;
    const query: Record<string, any> = {};
    if (activeOnly === 'true') {
      query.isActive = true;
    }
    if (typeof brand === 'string' && brand && brand !== 'all') {
      query.brand = { $in: [brand, 'all'] };
    }
    const items = await CulturalArt.find(query).sort({ order: 1, createdAt: -1 }).lean();
    res.json({ success: true, data: items });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Failed to fetch cultural festival cards' });
  }
};

export const getById = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, error: 'Invalid ID' });
    }
    const item = await CulturalArt.findById(req.params.id).lean();
    if (!item) return res.status(404).json({ success: false, error: 'Festival card not found' });
    res.json({ success: true, data: item });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const create = async (req: Request, res: Response) => {
  try {
    const cleanBody = sanitizePayload<Record<string, any>>(req.body || {});
    const { title, festivalName } = cleanBody;
    if (!title || !festivalName) {
      return res.status(400).json({ success: false, error: 'Title and Festival Name are required' });
    }
    const item = new CulturalArt(cleanBody);
    await item.save();
    await bump('cultural-arts');
    res.status(201).json({ success: true, data: item, message: 'Cultural Arts festival card created' });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, error: 'Invalid ID' });
    }
    const item = await CulturalArt.findByIdAndUpdate(req.params.id, sanitizePayload(req.body || {}), {
      new: true,
      runValidators: true
    });
    if (!item) return res.status(404).json({ success: false, error: 'Festival card not found' });
    await bump('cultural-arts');
    res.json({ success: true, data: item, message: 'Festival card updated successfully' });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, error: 'Invalid ID' });
    }
    const item = await CulturalArt.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, error: 'Festival card not found' });
    await bump('cultural-arts');
    res.json({ success: true, message: 'Festival card deleted successfully' });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
};

export const toggleActive = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, error: 'Invalid ID' });
    }
    const item = await CulturalArt.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, error: 'Festival card not found' });
    item.isActive = !item.isActive;
    await item.save();
    await bump('cultural-arts');
    res.json({ success: true, data: item, message: `Festival card is now ${item.isActive ? 'Active' : 'Inactive'}` });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
};
