import { Request, Response } from 'express';
import BuyerInterest from '../models/BuyerInterest';
import { bump } from '../middleware/cache';
import { isValidObjectId, parsePositiveInt, pickAllowed } from '../utils/security';

const PUBLIC_CREATE_FIELDS = [
  'reelId',
  'propertyId',
  'propertyTitle',
  'propertyPrice',
  'propertyLocation',
  'brand',
  'fullName',
  'phone',
  'email',
  'visitDate',
  'message',
] as const;

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const brand = typeof req.query.brand === 'string' ? req.query.brand : '';
    const status = typeof req.query.status === 'string' ? req.query.status : '';
    const filter: Record<string, unknown> = {};

    if (brand) filter.brand = brand;
    if (status) filter.status = status;

    const pageNum = parsePositiveInt(req.query.page, 1, 1000);
    const limitNum = parsePositiveInt(req.query.limit, 20, 100);
    const skip = (pageNum - 1) * limitNum;

    const [data, total] = await Promise.all([
      BuyerInterest.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum)
        .populate('reelId', 'title thumbnailUrl price')
        .populate('propertyId', 'title price location')
        .lean(),
      BuyerInterest.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Failed to fetch buyer interest submissions' });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id;
    if (!isValidObjectId(id)) {
      res.status(400).json({ success: false, error: 'Invalid ID' });
      return;
    }
    const data = await BuyerInterest.findById(id)
      .populate('reelId')
      .populate('propertyId')
      .lean();

    if (!data) {
      res.status(404).json({ success: false, error: 'Submission not found' });
      return;
    }
    res.json({ success: true, data });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Failed to fetch submission' });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const payload = pickAllowed<Record<string, any>>(req.body, PUBLIC_CREATE_FIELDS);
    if (!payload.fullName || !payload.phone) {
      res.status(400).json({ success: false, error: 'Full name and phone are required' });
      return;
    }
    if (payload.propertyId && !isValidObjectId(payload.propertyId)) {
      delete payload.propertyId;
    }
    if (payload.reelId && !isValidObjectId(payload.reelId)) {
      delete payload.reelId;
    }
    const data = await BuyerInterest.create(payload);
    await bump('buyer-interest');
    res.status(201).json({
      success: true,
      data,
      message: 'Thank you! Our property specialist will contact you shortly.'
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to submit interest' });
  }
};

export const updateStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id;
    if (!isValidObjectId(id)) {
      res.status(400).json({ success: false, error: 'Invalid ID' });
      return;
    }
    const status = typeof req.body?.status === 'string' ? req.body.status : undefined;
    const adminNote = typeof req.body?.adminNote === 'string' ? req.body.adminNote : undefined;
    const allowed = ['New', 'Contacted', 'Scheduled', 'Closed'];
    if (status && !allowed.includes(status)) {
      res.status(400).json({ success: false, error: `Status must be one of: ${allowed.join(', ')}` });
      return;
    }

    const updatePayload: Record<string, unknown> = {};
    if (status) updatePayload.status = status;
    if (adminNote !== undefined) updatePayload.adminNote = adminNote;

    const data = await BuyerInterest.findByIdAndUpdate(id, updatePayload, { new: true }).lean();
    if (!data) {
      res.status(404).json({ success: false, error: 'Submission not found' });
      return;
    }
    await bump('buyer-interest');
    res.json({ success: true, data, message: 'Status updated successfully' });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to update status' });
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id;
    if (!isValidObjectId(id)) {
      res.status(400).json({ success: false, error: 'Invalid ID' });
      return;
    }
    const data = await BuyerInterest.findByIdAndDelete(id).lean();
    if (!data) {
      res.status(404).json({ success: false, error: 'Submission not found' });
      return;
    }
    await bump('buyer-interest');
    res.json({ success: true, message: 'Submission deleted' });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to delete submission' });
  }
};
