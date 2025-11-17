import express from 'express';
import {
    createUser,
    getUser,
    getUserById,
    deleteUser,
    deactivateUser,
    activateUser
} from '../../controllers/users';

const router = express.Router();

router.get('/', getUser);
router.get('/:id', getUserById);
router.post('/', createUser);
router.delete('/:id', deleteUser);
router.patch('/:id/deactivate', deactivateUser);
router.patch('/:id/activate', activateUser);

export default router;