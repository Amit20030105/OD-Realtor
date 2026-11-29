import Ad from '../models/Ad';
import { createCrudController } from '../utils/crudFactory';

const ctrl = createCrudController(Ad, 'Ad');
export const { getAll, create, update, remove } = ctrl;
