import Gallery from '../models/Gallery';
import { createCrudController } from '../utils/crudFactory';

const ctrl = createCrudController(Gallery, 'Gallery');
export const { getAll, create, update, remove } = ctrl;
