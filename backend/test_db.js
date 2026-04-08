const prisma = require('./src/utils/prisma');

async function testConnection() {
    try {
        console.log('Testing Prisma connection...');
        const userCount = await prisma.user.count();
        console.log('Connection successful. User count:', userCount);
    } catch (error) {
        console.error('Prisma connection error:', error.message);
    } finally {
        await prisma.$disconnect();
    }
}

testConnection();
