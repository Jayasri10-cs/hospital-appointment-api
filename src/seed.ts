import prisma from './lib/prisma.js';

async function main() {
  // Clear existing records
  await prisma.appointment.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.patient.deleteMany();

  // Create patients
  const patient1 = await prisma.patient.create({
    data: {
      name: 'Arun Kumar',
      email: 'arun@example.com',
      phone: '9876543210',
      dateOfBirth: new Date('1995-05-15'),
    },
  });

  const patient2 = await prisma.patient.create({
    data: {
      name: 'Priya Sharma',
      email: 'priya@example.com',
      phone: '9876543211',
      dateOfBirth: new Date('2000-08-20'),
    },
  });

  // Create doctors
  const doctor1 = await prisma.doctor.create({
    data: {
      name: 'Dr. Ravi',
      specialty: 'Cardiology',
      email: 'ravi@example.com',
    },
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      name: 'Dr. Meena',
      specialty: 'Dermatology',
      email: 'meena@example.com',
    },
  });

  // Create appointments
  await prisma.appointment.create({
    data: {
      patientId: patient1.id,
      doctorId: doctor1.id,
      appointmentDate: new Date('2027-01-10T10:00:00'),
      status: 'scheduled',
      notes: 'Regular checkup',
    },
  });

  await prisma.appointment.create({
    data: {
      patientId: patient2.id,
      doctorId: doctor2.id,
      appointmentDate: new Date('2027-01-12T11:00:00'),
      status: 'scheduled',
      notes: 'Skin consultation',
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((error) => {
    console.error('Seeding failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });