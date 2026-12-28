import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from './patients.js';

import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from './doctors.js';

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from './appointments.js';

async function main() {
  console.log('===== PATIENT TESTS =====');

  const patient = await createPatient(
    'Test Patient',
    `test${Date.now()}@example.com`,
    '9876500000'
  );
  console.log('Created patient:', patient);

  console.log('Get patient:', await getPatient(patient.id));
  console.log('Search patients:', await searchPatients('Test Patient'));

  console.log(
    'Updated patient:',
    await updatePatientPhone(patient.id, '9876500001')
  );

  console.log('\n===== DOCTOR TESTS =====');

  const doctor = await createDoctor(
    'Dr. Test',
    'Cardiology',
    `doctor${Date.now()}@example.com`
  );
  console.log('Created doctor:', doctor);

  console.log('Get doctor:', await getDoctor(doctor.id));

  console.log(
    'Doctors by specialty:',
    await listDoctorsBySpecialty('Cardiology')
  );

  console.log('\n===== APPOINTMENT TESTS =====');

  const appointment = await bookAppointment(
    patient.id,
    doctor.id,
    new Date('2027-02-10T10:00:00'),
    'Test appointment'
  );
  console.log('Booked appointment:', appointment);

  console.log(
    'Full appointment:',
    await getAppointmentFull(appointment.id)
  );

  console.log(
    'Upcoming appointments:',
    await getDoctorUpcomingAppointments(doctor.id)
  );

  console.log(
    'Updated status:',
    await setAppointmentStatus(appointment.id, 'completed')
  );

  console.log(
    'Cancelled appointments:',
    await cancelAllPatientAppointments(patient.id)
  );

  await deleteAppointment(appointment.id);
  console.log('Appointment deleted successfully.');

  console.log('\n===== DELETE TESTS =====');

  await deletePatient(patient.id);
  console.log('Patient deleted successfully.');

  await deleteDoctor(doctor.id);
  console.log('Doctor deleted successfully.');

  console.log('\nALL TESTS COMPLETED SUCCESSFULLY!');
}

main()
  .catch((error) => {
    console.error('Test failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    // Prisma disconnects when the script finishes.
    const { default: prisma } = await import('./lib/prisma.js');
    await prisma.$disconnect();
  });