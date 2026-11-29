import { Request, Response } from 'express';
import Reel from '../models/Reel';
import { bump } from '../middleware/cache';
import { escapeRegex, isValidObjectId, parsePositiveInt, sanitizePayload } from '../utils/security';

export const getAll = async (req: Request, res: Response) => {
  try {
    const { brand, city, propertyType, isActive } = req.query;
    const page = parsePositiveInt(req.query.page, 1, 1000);
    const limit = parsePositiveInt(req.query.limit, 20, 100);
    const query: Record<string, any> = {};

    if (typeof brand === 'string' && brand) query.brand = brand;
    if (typeof city === 'string' && city.trim()) query.city = new RegExp(escapeRegex(city.trim()), 'i');
    if (typeof propertyType === 'string' && propertyType) query.propertyType = propertyType;
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    const skip = (page - 1) * limit;
    const [reels, total] = await Promise.all([
      Reel.find(query)
        .sort({ order: 1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Reel.countDocuments(query)
    ]);

    res.json({
      success: true,
      data: reels,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || 'Error fetching reels' });
  }
};

export const getById = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, error: 'Invalid reel ID' });
    }
    const reel = await Reel.findById(req.params.id).lean();
    if (!reel) {
      return res.status(404).json({ success: false, error: 'Reel not found' });
    }
    res.json({ success: true, data: reel });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || 'Error fetching reel' });
  }
};

export const create = async (req: Request, res: Response) => {
  try {
    const reel = new Reel(sanitizePayload(req.body || {}));
    await reel.save();
    await bump('reels');
    res.status(201).json({ success: true, data: reel, message: 'Reel created successfully' });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message || 'Validation failed' });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, error: 'Invalid reel ID' });
    }
    const reel = await Reel.findByIdAndUpdate(req.params.id, sanitizePayload(req.body || {}), {
      new: true,
      runValidators: true
    });
    if (!reel) {
      return res.status(404).json({ success: false, error: 'Reel not found' });
    }
    await bump('reels');
    res.json({ success: true, data: reel, message: 'Reel updated successfully' });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message || 'Update failed' });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, error: 'Invalid reel ID' });
    }
    const reel = await Reel.findByIdAndDelete(req.params.id);
    if (!reel) {
      return res.status(404).json({ success: false, error: 'Reel not found' });
    }
    await bump('reels');
    res.json({ success: true, message: 'Reel deleted successfully' });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message || 'Delete failed' });
  }
};

export const toggleActive = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, error: 'Invalid reel ID' });
    }
    const reel = await Reel.findById(req.params.id);
    if (!reel) {
      return res.status(404).json({ success: false, error: 'Reel not found' });
    }
    reel.isActive = !reel.isActive;
    await reel.save();
    await bump('reels');
    res.json({ success: true, data: reel, message: `Reel is now ${reel.isActive ? 'Active' : 'Inactive'}` });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message || 'Toggle failed' });
  }
};

export const reorder = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, error: 'Invalid reel ID' });
    }
    const orderNum = Number(req.body?.order);
    if (!Number.isFinite(orderNum)) {
      return res.status(400).json({ success: false, error: 'Valid numeric order is required' });
    }
    const reel = await Reel.findByIdAndUpdate(req.params.id, { order: orderNum }, { new: true });
    if (!reel) {
      return res.status(404).json({ success: false, error: 'Reel not found' });
    }
    await bump('reels');
    res.json({ success: true, data: reel, message: 'Order updated' });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message || 'Reorder failed' });
  }
};
