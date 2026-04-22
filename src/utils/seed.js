const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const LabResult = require('../models/LabResult');
const Payment = require('../models/Payment');

/**
 * Verifica si la base de datos ya contiene datos
 * @returns {Promise<boolean>} true si hay datos, false si está vacía
 */
const hasExistingData = async () => {
  try {
    const userCount = await User.countDocuments();
    return userCount > 0;
  } catch (error) {
    console.error('Error checking for existing data:', error.message);
    return true; // Si hay error, asumimos que hay datos para no duplicar
  }
};

/**
 * Crea usuarios de ejemplo
 * @returns {Promise<Array>} Array de usuarios creados
 */
const createSampleUsers = async () => {
  const users = await User.insertMany([
    {
      nombre: 'Juan',
      apellido: 'García',
      dni: '12345678',
      email: 'juan.garcia@example.com',
      telefono: '+54 9 11 2345-6789',
      obraSocial: 'OSDE',
      nroAfiliado: 'OS-123456'
    },
    {
      nombre: 'María',
      apellido: 'López',
      dni: '87654321',
      email: 'maria.lopez@example.com',
      telefono: '+54 9 11 9876-5432',
      obraSocial: 'Medifé',
      nroAfiliado: 'MD-654321'
    },
    {
      nombre: 'Carlos',
      apellido: 'Martínez',
      dni: '11223344',
      email: 'carlos.martinez@example.com',
      telefono: '+54 9 11 5555-6666',
      obraSocial: 'Swiss Medical',
      nroAfiliado: 'SM-112233'
    },
    {
      nombre: 'Ana',
      apellido: 'Rodríguez',
      dni: '55667788',
      email: 'ana.rodriguez@example.com',
      telefono: '+54 9 11 7777-8888',
      obraSocial: 'Galeno',
      nroAfiliado: 'GL-556677'
    }
  ]);

  console.log(`✓ ${users.length} usuarios creados`);
  return users;
};

/**
 * Crea turnos para un usuario
 */
const createAppointments = async (userId) => {
  const appointments = await Appointment.insertMany([
    {
      pacienteId: userId,
      medicoId: 'DR-001',
      especialidad: 'Clínica Médica',
      fechaHora: new Date('2026-04-25T10:00:00'),
      sede: 'Sede Central',
      estado: 'CONFIRMADO',
      tipo: 'PRESENCIAL'
    },
    {
      pacienteId: userId,
      medicoId: 'DR-002',
      especialidad: 'Dermatología',
      fechaHora: new Date('2026-04-28T15:30:00'),
      sede: 'Sede Norte',
      estado: 'PENDIENTE',
      tipo: 'TELEMEDICINA'
    },
    {
      pacienteId: userId,
      medicoId: 'DR-003',
      especialidad: 'Cardiología',
      fechaHora: new Date('2026-03-20T09:00:00'),
      sede: 'Sede Central',
      estado: 'ATENDIDO',
      tipo: 'PRESENCIAL'
    }
  ]);

  return appointments;
};

/**
 * Crea recetas para un usuario
 */
const createPrescriptions = async (userId) => {
  await Prescription.insertMany([
    {
      pacienteId: userId,
      medicoId: 'DR-001',
      medicamento: 'Ibuprofeno 400mg',
      dosis: '1 comprimido cada 8 horas',
      indicaciones: 'Tomar con alimentos. No exceder 3 días.',
      fechaEmision: new Date('2026-03-20'),
      estado: 'VIGENTE'
    },
    {
      pacienteId: userId,
      medicoId: 'DR-003',
      medicamento: 'Enalapril 10mg',
      dosis: '1 comprimido por día',
      indicaciones: 'Tomar en ayunas. Control de presión semanal.',
      fechaEmision: new Date('2026-03-15'),
      estado: 'VIGENTE'
    },
    {
      pacienteId: userId,
      medicoId: 'DR-001',
      medicamento: 'Amoxicilina 500mg',
      dosis: '1 comprimido cada 12 horas por 7 días',
      indicaciones: 'Completar el tratamiento aunque mejoren los síntomas.',
      fechaEmision: new Date('2026-02-10'),
      estado: 'USADA'
    }
  ]);
};

/**
 * Crea resultados de laboratorio para un usuario
 */
const createLabResults = async (userId) => {
  await LabResult.insertMany([
    {
      pacienteId: userId,
      estudio: 'Hemograma Completo',
      fechaRealizacion: new Date('2026-03-18'),
      estado: 'FINALIZADO',
      observaciones: 'Valores dentro de parámetros normales.',
      resultados: [
        { parametro: 'Glóbulos Rojos', valor: '4.8', unidad: 'mill/mm³', rangoReferencia: '4.5-5.5', fueraDeRango: false },
        { parametro: 'Hemoglobina', valor: '14.2', unidad: 'g/dL', rangoReferencia: '13.0-17.0', fueraDeRango: false },
        { parametro: 'Glóbulos Blancos', valor: '7200', unidad: '/mm³', rangoReferencia: '4500-11000', fueraDeRango: false },
        { parametro: 'Plaquetas', valor: '245000', unidad: '/mm³', rangoReferencia: '150000-400000', fueraDeRango: false }
      ]
    },
    {
      pacienteId: userId,
      estudio: 'Perfil Lipídico',
      fechaRealizacion: new Date('2026-03-18'),
      estado: 'FINALIZADO',
      observaciones: 'Colesterol LDL levemente elevado. Se sugiere control en 3 meses.',
      resultados: [
        { parametro: 'Colesterol Total', valor: '215', unidad: 'mg/dL', rangoReferencia: '<200', fueraDeRango: true },
        { parametro: 'Colesterol HDL', valor: '52', unidad: 'mg/dL', rangoReferencia: '>40', fueraDeRango: false },
        { parametro: 'Colesterol LDL', valor: '140', unidad: 'mg/dL', rangoReferencia: '<130', fueraDeRango: true },
        { parametro: 'Triglicéridos', valor: '115', unidad: 'mg/dL', rangoReferencia: '<150', fueraDeRango: false }
      ]
    },
    {
      pacienteId: userId,
      estudio: 'Glucemia en Ayunas',
      fechaRealizacion: new Date('2026-03-10'),
      estado: 'FINALIZADO',
      resultados: [
        { parametro: 'Glucosa', valor: '92', unidad: 'mg/dL', rangoReferencia: '70-110', fueraDeRango: false }
      ]
    }
  ]);
};

/**
 * Crea pagos para un usuario y un turno
 */
const createPayments = async (userId, appointmentId) => {
  await Payment.insertMany([
    {
      pacienteId: userId,
      turnoId: appointmentId,
      concepto: 'Coseguro consulta Cardiología',
      monto: 3500,
      metodoPago: 'TARJETA',
      estado: 'APROBADO',
      fechaPago: new Date('2026-03-15')
    },
    {
      pacienteId: userId,
      concepto: 'Coseguro estudios de laboratorio',
      monto: 1200,
      metodoPago: 'BILLETERA_VIRTUAL',
      estado: 'APROBADO',
      fechaPago: new Date('2026-03-18')
    }
  ]);
};

/**
 * Función principal de seed
 * Verifica si hay datos y si no, crea usuarios y sus documentos asociados
 */
const seedDatabase = async () => {
  try {
    // Verificar si ya hay datos
    const hasData = await hasExistingData();
    if (hasData) {
      console.log('ℹ Base de datos ya contiene datos. Seed omitido.');
      return;
    }

    console.log('\n🌱 Iniciando seed de datos...\n');

    // Crear usuarios
    const users = await createSampleUsers();

    // Para cada usuario, crear datos asociados
    for (let i = 0; i < users.length; i++) {
      const user = users[i];
      console.log(`\n  Creando datos para usuario: ${user.nombre} ${user.apellido}`);

      // Crear turnos
      const appointments = await createAppointments(user._id);
      console.log(`  ✓ ${appointments.length} turnos creados`);

      // Crear recetas
      await createPrescriptions(user._id);
      console.log(`  ✓ Recetas creadas`);

      // Crear resultados de laboratorio
      await createLabResults(user._id);
      console.log(`  ✓ Resultados de laboratorio creados`);

      // Crear pagos (usando el último turno)
      if (appointments.length > 0) {
        await createPayments(user._id, appointments[appointments.length - 1]._id);
        console.log(`  ✓ Pagos creados`);
      }
    }

    console.log('\n✅ Seed completado exitosamente!\n');
  } catch (error) {
    console.error('❌ Error durante el seed:', error.message);
    console.error(error);
  }
};

module.exports = seedDatabase;
