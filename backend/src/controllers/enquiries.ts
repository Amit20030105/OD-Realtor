import { Request, Response } from 'express';
import Enquiry from '../models/Enquiry';
import { bump } from '../middleware/cache';
import { isValidObjectId, parsePositiveInt, pickAllowed, sanitizePayload } from '../utils/security';

const PUBLIC_CREATE_FIELDS = [
  'fullName',
  'email',
  'phone',
  'brand',
  'role',
  'propertyType',
  'budget',
  'message',
  'meetingDate',
] as const;

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const brand = typeof req.query.brand === 'string' ? req.query.brand : '';
    const status = typeof req.query.status === 'string' ? req.query.status : '';
    const role = typeof req.query.role === 'string' ? req.query.role : '';

    const filter: Record<string, unknown> = {};
    if (brand) filter.brand = brand;
    if (status) filter.status = status;
    if (role) filter.role = role;

    const pageNum = parsePositiveInt(req.query.page, 1, 1000);
    const limitNum = parsePositiveInt(req.query.limit, 20, 100);
    const skip = (pageNum - 1) * limitNum;

    const [data, total] = await Promise.all([
      Enquiry.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum).select('-__v').lean(),
      Enquiry.countDocuments(filter),
    ]);

    res.json({ success: true, data, total, page: pageNum, limit: limitNum });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Failed to fetch enquiries' });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id;
    if (!isValidObjectId(id)) {
      res.status(400).json({ success: false, error: 'Invalid ID' });
      return;
    }
    const data = await Enquiry.findById(id).select('-__v').lean();
    if (!data) {
      res.status(404).json({ success: false, error: 'Enquiry not found' });
      return;
    }
    res.json({ success: true, data });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Failed to fetch enquiry' });
  }
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const payload = pickAllowed<Record<string, any>>(req.body, PUBLIC_CREATE_FIELDS);
    if (!payload.fullName) {
      res.status(400).json({ success: false, error: 'Full name is required' });
      return;
    }
    const data = await Enquiry.create(payload);
    await bump('enquiries');
    res.status(201).json({ success: true, data, message: 'Enquiry submitted successfully' });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to create enquiry' });
  }
};

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id;
    if (!isValidObjectId(id)) {
      res.status(400).json({ success: false, error: 'Invalid ID' });
      return;
    }
    const data = await Enquiry.findByIdAndUpdate(id, sanitizePayload(req.body || {}), {
      new: true,
      runValidators: true
    })
      .select('-__v')
      .lean();
    if (!data) {
      res.status(404).json({ success: false, error: 'Enquiry not found' });
      return;
    }
    await bump('enquiries');
    res.json({ success: true, data, message: 'Enquiry updated' });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to update enquiry' });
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

    const data = await Enquiry.findByIdAndUpdate(id, updatePayload, { new: true }).select('-__v').lean();
    if (!data) {
      res.status(404).json({ success: false, error: 'Enquiry not found' });
      return;
    }
    await bump('enquiries');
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
    const data = await Enquiry.findByIdAndDelete(id).lean();
    if (!data) {
      res.status(404).json({ success: false, error: 'Enquiry not found' });
      return;
    }
    await bump('enquiries');
    res.json({ success: true, message: 'Enquiry deleted' });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to delete enquiry' });
  }
};
