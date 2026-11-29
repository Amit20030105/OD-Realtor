import { Request, Response } from 'express';
import Property from '../models/Property';
import { bump } from '../middleware/cache';
import { escapeRegex, isValidObjectId, parsePositiveInt, sanitizePayload } from '../utils/security';

export const getProperties = async (req: Request, res: Response) => {
  try {
    const { category, type, city, minPrice, maxPrice, beds, brand, status, cursor } = req.query;
    const page = parsePositiveInt(req.query.page, 1, 1000);
    const limit = parsePositiveInt(req.query.limit, 20, 100);

    const query: Record<string, any> = {};
    if (typeof status === 'string' && status !== 'all') {
      query.status = status;
    } else if (status !== 'all') {
      query.status = { $in: ['Available', 'Sold', 'Sold Out'] };
    }
    if (typeof brand === 'string' && brand) query.brand = brand;
    if (typeof category === 'string' && category) query.category = category;
    if (typeof type === 'string' && type) query.type = type;
    if (typeof city === 'string' && city.trim()) {
      query.city = new RegExp(escapeRegex(city.trim()), 'i');
    }
    if (beds !== undefined && Number.isFinite(Number(beds))) {
      query.beds = { $gte: Number(beds) };
    }
    if (minPrice !== undefined || maxPrice !== undefined) {
      const priceFilter: Record<string, number> = {};
      if (minPrice !== undefined && Number.isFinite(Number(minPrice))) priceFilter.$gte = Number(minPrice);
      if (maxPrice !== undefined && Number.isFinite(Number(maxPrice))) priceFilter.$lte = Number(maxPrice);
      if (Object.keys(priceFilter).length > 0) query.price = priceFilter;
    }
    if (cursor && isValidObjectId(cursor)) {
      query._id = { $lt: cursor };
    }

    const skip = (page - 1) * limit;
    const [properties, total] = await Promise.all([
      Property.find(query)
        .sort({ createdAt: -1 })
        .skip(cursor ? 0 : skip)
        .limit(limit)
        .select('-__v')
        .lean()
        .maxTimeMS(3000),
      Property.countDocuments(query)
    ]);

    res.json({
      success: true,
      data: properties,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Error fetching properties', issues: [error.message] });
  }
};

export const getPropertyById = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid property ID' });
    }
    const property = await Property.findById(req.params.id).select('-__v').lean();
    if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
    res.json({ success: true, data: property });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Error fetching property', error: error.message });
  }
};

export const createProperty = async (req: Request, res: Response) => {
  try {
    const body = sanitizePayload<Record<string, any>>(req.body || {});
    if (!body.slug && typeof body.title === 'string' && body.title) {
      body.slug = body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now();
    }
    if (!body.city) {
      body.city = typeof body.location === 'string' && body.location
        ? body.location.split(',').pop()?.trim() || 'Bhubaneswar'
        : 'Bhubaneswar';
    }
    const property = new Property(body);
    await property.save();
    await bump('properties');
    res.status(201).json({ success: true, data: property, message: 'Property created' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: 'Validation failed', issues: [error.message] });
  }
};

export const updateProperty = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid property ID' });
    }
    const body = sanitizePayload<Record<string, any>>(req.body || {});
    const property = await Property.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
    if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
    await bump('properties');
    res.json({ success: true, data: property, message: 'Property updated' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: 'Update failed', issues: [error.message] });
  }
};

export const deleteProperty = async (req: Request, res: Response) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid property ID' });
    }
    const property = await Property.findByIdAndUpdate(req.params.id, { status: 'Archived' }, { new: true });
    if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
    await bump('properties');
    res.json({ success: true, message: 'Archived successfully' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: 'Delete failed', issues: [error.message] });
  }
};
