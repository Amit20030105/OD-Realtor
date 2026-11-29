import Team from '../models/Team';
import { createCrudController } from '../utils/crudFactory';

const ctrl = createCrudController(Team, 'Team member');
export const { getAll, create, update, remove } = ctrl;
