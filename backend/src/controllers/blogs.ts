import Blog from '../models/Blog';
import { createCrudController } from '../utils/crudFactory';

const ctrl = createCrudController(Blog, 'Blog');
export const { getAll, create, update, remove } = ctrl;
