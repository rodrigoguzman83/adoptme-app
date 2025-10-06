import { faker } from '@faker-js/faker';
import { createHash } from './index.js';

export const generateMockUsers = async (count = 50) => {
    const users = [];
    const roles = ['user', 'admin'];

    // Encriptar la contraseña "coder123" una sola vez
    const hashedPassword = await createHash('coder123');

    for (let i = 0; i < count; i++) {
        users.push({
            first_name: faker.person.firstName(),
            last_name: faker.person.lastName(),
            email: faker.internet.email(),
            password: hashedPassword,
            role: faker.helpers.arrayElement(roles),
            pets: []
        });
    }

    return users;
};
