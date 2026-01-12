export const specialties = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    description: 'Heart and cardiovascular system',
    icon: '❤️',
    color: '#ef4444'
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    description: 'Skin, hair, and nails',
    icon: '🧴',
    color: '#f59e0b'
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    description: 'Children\'s health and development',
    icon: '👶',
    color: '#10b981'
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    description: 'Bones, joints, and muscles',
    icon: '🦴',
    color: '#6366f1'
  },
  {
    id: 'neurology',
    name: 'Neurology',
    description: 'Brain and nervous system',
    icon: '🧠',
    color: '#8b5cf6'
  },
  {
    id: 'ophthalmology',
    name: 'Ophthalmology',
    description: 'Eye care and vision',
    icon: '👁️',
    color: '#0ea5e9'
  },
  {
    id: 'dentistry',
    name: 'Dentistry',
    description: 'Oral health and dental care',
    icon: '🦷',
    color: '#14b8a6'
  },
  {
    id: 'general',
    name: 'General Practice',
    description: 'Primary care and general health',
    icon: '🩺',
    color: '#06b6d4'
  }
];

export const doctors = [
  // Cardiology
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'cardiology',
    experience: '15 years',
    rating: 4.9,
    reviews: 234,
    image: '👩‍⚕️',
    address: 'Heart Center, 456 Cardiac Way, Suite 200, Health City',
    availability: ['Monday', 'Wednesday', 'Friday'],
    timeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'cardiology',
    experience: '12 years',
    rating: 4.8,
    reviews: 189,
    image: '👨‍⚕️',
    address: 'Cardio Care, 789 Pulse Blvd, Floor 4, Health City',
    availability: ['Tuesday', 'Thursday', 'Saturday'],
    timeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00']
  },

  // Dermatology
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    specialty: 'dermatology',
    experience: '10 years',
    rating: 4.9,
    reviews: 312,
    image: '👩‍⚕️',
    address: 'Skin & Laser Clinic, 123 Glow St, Suite 101, Health City',
    availability: ['Monday', 'Tuesday', 'Thursday'],
    timeSlots: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00']
  },
  {
    id: 4,
    name: 'Dr. James Williams',
    specialty: 'dermatology',
    experience: '8 years',
    rating: 4.7,
    reviews: 156,
    image: '👨‍⚕️',
    address: 'DermCare Center, 555 Clear Skin Ave, Health City',
    availability: ['Wednesday', 'Friday', 'Saturday'],
    timeSlots: ['10:00', '11:00', '14:00', '15:00', '16:00']
  },

  // Pediatrics
  {
    id: 5,
    name: 'Dr. Lisa Anderson',
    specialty: 'pediatrics',
    experience: '18 years',
    rating: 5.0,
    reviews: 428,
    image: '👩‍⚕️',
    address: 'Kids First Medical, 222 Playful Ln, Health City',
    availability: ['Monday', 'Wednesday', 'Friday'],
    timeSlots: ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00']
  },
  {
    id: 6,
    name: 'Dr. Robert Taylor',
    specialty: 'pediatrics',
    experience: '14 years',
    rating: 4.8,
    reviews: 267,
    image: '👨‍⚕️',
    address: 'Junior Health Clinic, 333 Growth Rd, Suite 5, Health City',
    availability: ['Tuesday', 'Thursday', 'Saturday'],
    timeSlots: ['09:00', '10:00', '11:00', '13:00', '14:00']
  },

  // Orthopedics
  {
    id: 7,
    name: 'Dr. David Martinez',
    specialty: 'orthopedics',
    experience: '20 years',
    rating: 4.9,
    reviews: 345,
    image: '👨‍⚕️',
    address: 'Bone & Joint Institute, 888 Mobility Dr, Health City',
    availability: ['Monday', 'Tuesday', 'Friday'],
    timeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
  },
  {
    id: 8,
    name: 'Dr. Jennifer Lee',
    specialty: 'orthopedics',
    experience: '11 years',
    rating: 4.7,
    reviews: 198,
    image: '👩‍⚕️',
    address: 'Ortho Specialist Center, 999 Strength Ave, Health City',
    availability: ['Wednesday', 'Thursday', 'Saturday'],
    timeSlots: ['10:00', '11:00', '14:00', '15:00']
  },

  // Neurology
  {
    id: 9,
    name: 'Dr. Christopher Brown',
    specialty: 'neurology',
    experience: '16 years',
    rating: 4.9,
    reviews: 289,
    image: '👨‍⚕️',
    address: 'Neuroscience Center, 111 Brain Blvd, Suite 300, Health City',
    availability: ['Monday', 'Wednesday', 'Thursday'],
    timeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00']
  },
  {
    id: 10,
    name: 'Dr. Amanda White',
    specialty: 'neurology',
    experience: '13 years',
    rating: 4.8,
    reviews: 223,
    image: '👩‍⚕️',
    address: 'Cognitive Care, 444 Mindful Way, Health City',
    availability: ['Tuesday', 'Friday', 'Saturday'],
    timeSlots: ['09:00', '10:00', '14:00', '15:00', '16:00']
  },

  // Ophthalmology
  {
    id: 11,
    name: 'Dr. Kevin Park',
    specialty: 'ophthalmology',
    experience: '9 years',
    rating: 4.8,
    reviews: 176,
    image: '👨‍⚕️',
    address: 'Vision Plus Clinic, 777 Sight St, Suite 12, Health City',
    availability: ['Monday', 'Tuesday', 'Thursday'],
    timeSlots: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00']
  },
  {
    id: 12,
    name: 'Dr. Rachel Kim',
    specialty: 'ophthalmology',
    experience: '12 years',
    rating: 4.9,
    reviews: 234,
    image: '👩‍⚕️',
    address: 'Eye Care Specialists, 888 Focus Rd, Health City',
    availability: ['Wednesday', 'Friday', 'Saturday'],
    timeSlots: ['10:00', '11:00', '14:00', '15:00', '16:00']
  },

  // Dentistry
  {
    id: 13,
    name: 'Dr. Daniel Garcia',
    specialty: 'dentistry',
    experience: '14 years',
    rating: 4.9,
    reviews: 312,
    image: '👨‍⚕️',
    address: 'Smile Dental Studio, 123 Bright Ave, Health City',
    availability: ['Monday', 'Wednesday', 'Friday'],
    timeSlots: ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
  },
  {
    id: 14,
    name: 'Dr. Michelle Thompson',
    specialty: 'dentistry',
    experience: '10 years',
    rating: 4.8,
    reviews: 245,
    image: '👩‍⚕️',
    address: 'Pearly White Dental, 456 Enamel St, Health City',
    availability: ['Tuesday', 'Thursday', 'Saturday'],
    timeSlots: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00']
  },

  // General Practice
  {
    id: 15,
    name: 'Dr. William Davis',
    specialty: 'general',
    experience: '22 years',
    rating: 4.9,
    reviews: 456,
    image: '👨‍⚕️',
    address: 'Family Health Center, 101 Wellness Blvd, Health City',
    availability: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    timeSlots: ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00']
  },
  {
    id: 16,
    name: 'Dr. Patricia Moore',
    specialty: 'general',
    experience: '17 years',
    rating: 4.8,
    reviews: 389,
    image: '👩‍⚕️',
    address: 'Community Medical, 202 Care Ln, Health City',
    availability: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
    timeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
  }
];

export const getDoctorsBySpecialty = (specialtyId) => {
  return doctors.filter(doctor => doctor.specialty === specialtyId);
};

export const getDoctorById = (doctorId) => {
  return doctors.find(doctor => doctor.id === parseInt(doctorId));
};

export const getSpecialtyById = (specialtyId) => {
  return specialties.find(specialty => specialty.id === specialtyId);
};
