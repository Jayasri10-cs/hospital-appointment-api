import prisma from './lib/prisma.js';

// 1. Create a new patient
export async function createPatient(
  name: string,
  email: string,
  phone?: string,
  dateOfBirth?: Date
) {
  return await prisma.patient.create({
  data: {
    name,
    email,
    ...(phone !== undefined && { phone }),
    ...(dateOfBirth !== undefined && { dateOfBirth }),
  },
});
}

// 2. Get a patient by ID
export async function getPatient(id: number) {
  return await prisma.patient.findUnique({
    where: { id },
  });
}

// 3. Search patients by name
export async function searchPatients(search: string) {
  return await prisma.patient.findMany({
    where: {
      name: {
        contains: search,
        mode: 'insensitive',
      },
    },
  });
}

// 4. Update a patient's phone number
export async function updatePatientPhone(
  id: number,
  phone: string
) {
  return await prisma.patient.update({
    where: { id },
    data: { phone },
  });
}

// 5. Delete a patient
export async function deletePatient(id: number) {
  return await prisma.patient.delete({
    where: { id },
  });
}