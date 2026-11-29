import { Request, Response } from 'express';
import SellerRequest from '../models/SellerRequest';
import Property from '../models/Property';
import { bump } from '../middleware/cache';
import { escapeRegex, isValidObjectId, parsePositiveInt, pickAllowed } from '../utils/security';

const PUBLIC_CREATE_FIELDS = [
  'fullName',
  'phone',
  'email',
  'propertyType',
  'location',
  'city',
  'askingPrice',
  'askingPriceDisplay',
  'area',
  'bhk',
  'amenities',
  'description',
  'mediaUrls',
  'brand',
] as const;

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const status = typeof req.query.status === 'string' ? req.query.status : '';
    const city = typeof req.query.city === 'string' ? req.query.city : '';
    const propertyType = typeof req.query.propertyType === 'string' ? req.query.propertyType : '';
    const brand = typeof req.query.brand === 'string' ? req.query.brand : '';

    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    if (city.trim()) filter.city = new RegExp(escapeRegex(city.trim()), 'i');
    if (propertyType) filter.propertyType = propertyType;
    if (brand) filter.brand = brand;

    const pageNum = parsePositiveInt(req.query.page, 1, 1000);
    const limitNum = parsePositiveInt(req.query.limit, 20, 100);
    const skip = (pageNum - 1) * limitNum;

    const [data, total] = await Promise.all([
      SellerRequest.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum).lean(),
      SellerRequest.countDocuments(filter)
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
    res.status(500).json({ success: false, error: err.message || 'Failed to fetch seller requests' });
  }
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id;
    if (!isValidObjectId(id)) {
      res.status(400).json({ success: false, error: 'Invalid ID' });
      return;
    }
    const data = await SellerRequest.findById(id).lean();
    if (!data) {
      res.status(404).json({ success: false, error: 'Request not found' });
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
    if (!payload.fullName || !payload.phone || !payload.propertyType || !payload.location || !payload.askingPrice) {
      res.status(400).json({ success: false, error: 'Please provide all required fields' });
      return;
    }

    const data = await SellerRequest.create(payload);
    await bump('seller-requests');
    res.status(201).json({
      success: true,
      data,
      message: 'Your property listing request has been submitted! It will be reviewed by our admin team within 24-48 hours.'
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to submit request' });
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
    const allowed = ['Pending', 'Approved', 'Rejected'];
    if (status && !allowed.includes(status)) {
      res.status(400).json({ success: false, error: `Status must be one of: ${allowed.join(', ')}` });
      return;
    }

    const sellerReq = await SellerRequest.findById(id);
    if (!sellerReq) {
      res.status(404).json({ success: false, error: 'Request not found' });
      return;
    }

    if (status) sellerReq.status = status;
    if (adminNote !== undefined) sellerReq.adminNote = adminNote;
    await sellerReq.save();

    if (status === 'Approved') {
      const slug = `od-realtors-${sellerReq.propertyType.toLowerCase()}-${Date.now()}`;
      await Property.create({
        title: `${sellerReq.bhk || sellerReq.propertyType} in ${sellerReq.location}`,
        slug,
        description: sellerReq.description || `Verified listing by ${sellerReq.fullName}`,
        type: ['Residential', 'Apartment', 'Villa', 'Commercial', 'Land', 'Plot'].includes(sellerReq.propertyType)
          ? sellerReq.propertyType
          : 'Residential',
        price: sellerReq.askingPrice,
        priceDisplay: sellerReq.askingPriceDisplay || `₹${(sellerReq.askingPrice / 100000).toFixed(1)} Lakh`,
        location: sellerReq.location,
        city: sellerReq.city || 'Bhubaneswar',
        area: sellerReq.area ? `${sellerReq.area} sq.ft` : undefined,
        bhk: sellerReq.bhk,
        brand: 'realtors',
        status: 'Available',
        imageUrls: sellerReq.mediaUrls && sellerReq.mediaUrls.length > 0 ? sellerReq.mediaUrls : [],
        amenities: sellerReq.amenities || [],
        sellerContact: {
          name: sellerReq.fullName,
          phone: sellerReq.phone,
          email: sellerReq.email
        }
      });
      await bump('properties');
    }

    await bump('seller-requests');
    res.json({ success: true, data: sellerReq, message: `Request marked as ${status}` });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to update request' });
  }
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id;
    if (!isValidObjectId(id)) {
      res.status(400).json({ success: false, error: 'Invalid ID' });
      return;
    }
    const data = await SellerRequest.findByIdAndDelete(id).lean();
    if (!data) {
      res.status(404).json({ success: false, error: 'Request not found' });
      return;
    }
    await bump('seller-requests');
    res.json({ success: true, message: 'Request deleted' });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to delete request' });
  }
};
