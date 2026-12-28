import prisma from './lib/prisma.js';

// 1. Create a doctor
export async function createDoctor(
  name: string,
  specialty: string,
  email: string
) {
  return await prisma.doctor.create({
    data: {
      name,
      specialty,
      email,
    },
  });
}

// 2. Get a doctor by ID
export async function getDoctor(id: number) {
  return await prisma.doctor.findUnique({
    where: { id },
  });
}

// 3. List doctors by specialty
export async function listDoctorsBySpecialty(specialty: string) {
  return await prisma.doctor.findMany({
    where: {
      specialty: {
        contains: specialty,
        mode: 'insensitive',
      },
    },
  });
}

// 4. Delete a doctor
export async function deleteDoctor(id: number) {
  try {
    return await prisma.doctor.delete({
      where: { id },
    });
  } catch (error) {
    if (
      error &&
      typeof error === 'object' &&
      'code' in error &&
      error.code === 'P2003'
    ) {
      throw new Error(
        'Cannot delete this doctor because appointments are linked to them.'
      );
    }

    throw error;
  }
}