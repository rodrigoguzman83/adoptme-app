import { faker } from '@faker-js/faker';

export const generateMockPets = (count = 50) => {
    const pets = [];
    const species = ['Dog', 'Cat', 'Bird', 'Hamster', 'Rabbit', 'Fish'];

    for (let i = 0; i < count; i++) {
        pets.push({
            name: faker.animal.dog(),
            specie: faker.helpers.arrayElement(species),
            birthDate: faker.date.past({ years: 10 }),
            adopted: false,
            image: faker.image.url()
        });
    }

    return pets;
};
