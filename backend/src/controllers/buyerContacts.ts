import { Request, Response } from 'express';
import BuyerContact from '../models/BuyerContact';
import { bump } from '../middleware/cache';
import { isValidObjectId, parsePositiveInt, pickAllowed } from '../utils/security';

const PUBLIC_CREATE_FIELDS = [
  'propertyId',
  'propertyTitle',
  'fullName',
  'phone',
  'preferredCallTime',
  'preferredDate',
  'message',
] as const;

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const status = typeof req.query.status === 'string' ? req.query.status : '';
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;

    const pageNum = parsePositiveInt(req.query.page, 1, 1000);
    const limitNum = parsePositiveInt(req.query.limit, 20, 100);
    const skip = (pageNum - 1) * limitNum;

    const [data, total] = await Promise.all([
      BuyerContact.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum)
        .populate('propertyId', 'title price location')
        .lean(),
      BuyerContact.countDocuments(filter)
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
    res.status(500).json({ success: false, error: err.message || 'Failed to fetch contact requests' });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id;
    if (!isValidObjectId(id)) {
      res.status(400).json({ success: false, error: 'Invalid ID' });
      return;
    }
    const data = await BuyerContact.findById(id).populate('propertyId').lean();
    if (!data) {
      res.status(404).json({ success: false, error: 'Contact request not found' });
      return;
    }
    res.json({ success: true, data });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Failed to fetch request' });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const payload = pickAllowed<Record<string, any>>(req.body, PUBLIC_CREATE_FIELDS);
    if (!payload.fullName || !payload.phone) {
      res.status(400).json({ success: false, error: 'Full name and phone number are required' });
      return;
    }
    if (payload.propertyId && !isValidObjectId(payload.propertyId)) {
      delete payload.propertyId;
    }
    const data = await BuyerContact.create(payload);
    await bump('buyer-contacts');
    res.status(201).json({
      success: true,
      data,
      message: 'Your inquiry has been received! Our verified partner will call you back.'
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to submit contact request' });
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
    const allowed = ['New', 'Contacted', 'Closed'];
    if (status && !allowed.includes(status)) {
      res.status(400).json({ success: false, error: `Status must be one of: ${allowed.join(', ')}` });
      return;
    }

    const updatePayload: Record<string, unknown> = {};
    if (status) updatePayload.status = status;
    if (adminNote !== undefined) updatePayload.adminNote = adminNote;

    const data = await BuyerContact.findByIdAndUpdate(id, updatePayload, { new: true }).lean();
    if (!data) {
      res.status(404).json({ success: false, error: 'Request not found' });
      return;
    }
    await bump('buyer-contacts');
    res.json({ success: true, data, message: 'Status updated' });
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
    const data = await BuyerContact.findByIdAndDelete(id).lean();
    if (!data) {
      res.status(404).json({ success: false, error: 'Request not found' });
      return;
    }
    await bump('buyer-contacts');
    res.json({ success: true, message: 'Request deleted' });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to delete request' });
  }
};
