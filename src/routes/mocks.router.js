import { Router } from 'express';
import { generateMockPets } from '../utils/mockingPets.js';
import { generateMockUsers } from '../utils/mockingUsers.js';
import Users from '../dao/Users.dao.js';
import Pets from '../dao/Pets.dao.js';

const router = Router();
const usersService = new Users();
const petsService = new Pets();

// Endpoint GET /mockingpets - Genera 100 mascotas mock
router.get('/mockingpets', (req, res) => {
    try {
        const pets = generateMockPets(100);
        res.status(200).json({ status: 'success', payload: pets });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// Endpoint GET /mockingusers - Genera 50 usuarios mock
router.get('/mockingusers', async (req, res) => {
    try {
        const users = await generateMockUsers(50);
        res.status(200).json({ status: 'success', payload: users });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// Endpoint POST /generateData - Genera e inserta datos en la base de datos
router.post('/generateData', async (req, res) => {
    try {
        const { users = 0, pets = 0 } = req.body;

        // Validar que los parámetros sean números positivos
        if (isNaN(users) || isNaN(pets) || users <= 0 || pets <= 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Los parámetros "users" y "pets" deben ser números positivos'
            });
        }

        const results = {
            usersInserted: 0,
            petsInserted: 0
        };

        // Generar e insertar usuarios si se solicitan
        if (users > 0) {
            const mockUsers = await generateMockUsers(users);
            const insertedUsers = await usersService.get({}).then(() => {
                return Promise.all(mockUsers.map(user => usersService.save(user)));
            });
            results.usersInserted = insertedUsers.length;
        }

        // Generar e insertar mascotas si se solicitan
        if (pets > 0) {
            const mockPets = generateMockPets(pets);
            const insertedPets = await Promise.all(
                mockPets.map(pet => petsService.save(pet))
            );
            results.petsInserted = insertedPets.length;
        }

        res.status(201).json({
            status: 'success',
            message: 'Datos generados e insertados correctamente',
            payload: results
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

export default router;
