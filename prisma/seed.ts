import { PrismaPg } from '@prisma/adapter-pg';
import { hashPassword } from 'src/utils/hash';
import { PrismaClient } from '../src/generated/prisma/client';

const pool = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter: pool });

async function main() {
    // --- Example Roles ---
    const adminRole = await prisma.role.upsert({
        where: { name: 'ADMIN' },
        update: {},
        create: { name: 'ADMIN' },
    });

    const userRole = await prisma.role.upsert({
        where: { name: 'USER' },
        update: {},
        create: { name: 'USER' },
    });

    const partnerRole = await prisma.role.upsert({
        where: { name: 'PARTNER' },
        update: {},
        create: { name: 'PARTNER' },
    });

    console.log(`Roles are created: ${adminRole.name}, ${userRole.name}, ${partnerRole.name}`);

    // --- Example Admin User ---

    const password = 'User1234!'
    const hashedPassword = await hashPassword(password);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@gmail.com' },
        update: {},
        create: {
            email: 'admin@gmail.com',
            name: 'Admin User',
            password: hashedPassword,
            verifiedAt: new Date(),
            city: "Makati, Southern Manila District, Metro Manila, Philippines",
            latitude: 14.5567949,
            longitude: 121.0211226,
            country: "Philippines",
            role: {
                connect: { id: adminRole.id },
            },
        },
    });

    console.log(`Admin user created: ${admin.email} - ${password}`)

    if (process.env.NODE_ENV !== 'production') {
        // --- Temporary Seed Users ---

        const tempPassword = 'User1234!';
        const tempHashedPassword = await hashPassword(tempPassword);

        // TEMP USER – ONBOARDED
        const onboardedUser = await prisma.user.upsert({
            where: { email: "user.onboarded@gmail.com" },
            update: {},
            create: {
                email: "user.onboarded@gmail.com",
                name: "Onboarded User",
                password: tempHashedPassword,
                verifiedAt: new Date(),
                city: "Quezon City, Metro Manila, Philippines",
                latitude: 14.676,
                longitude: 121.0437,
                country: "Philippines",
                role: {
                    connect: { id: userRole.id },
                },
                isOnboarded: true,
            },
        });

        // TEMP USER – OFFBOARDED
        const offboardedUser = await prisma.user.upsert({
            where: { email: "user.offboarded@gmail.com" },
            update: {},
            create: {
                email: "user.offboarded@gmail.com",
                name: "Offboarded User",
                password: tempHashedPassword,
                verifiedAt: new Date(),
                city: "Quezon City, Metro Manila, Philippines",
                latitude: 14.676,
                longitude: 121.0437,
                country: "Philippines",
                role: {
                    connect: { id: userRole.id },
                },
            },
        });

        console.log("Temp users created:");
        console.log("Onboarded:", onboardedUser.email);
        console.log("Offboarded:", offboardedUser.email);


        // TEMP PARTNER
        const tempPartner = await prisma.user.upsert({
            where: { email: 'partner@gmail.com' },
            update: {},
            create: {
                isOnboarded: true,
                email: 'partner@gmail.com',
                name: 'Temporary Partner',
                password: tempHashedPassword,
                verifiedAt: new Date(),
                city: "Taguig, Metro Manila, Philippines",
                latitude: 14.5176,
                longitude: 121.0509,
                country: "Philippines",
                role: {
                    connect: { id: partnerRole.id },
                },
            },
        });

        console.log(`Temp PARTNER created: ${tempPartner.email} - ${tempPassword}`);
    }


    console.log('Database seeded ✅');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
