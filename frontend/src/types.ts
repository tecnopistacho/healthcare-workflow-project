type Appointment = {
    date: string,
    time: string,
    location: string,
    purpose: string,
    waitingArea: string,
    queueTicket: string
}

const appointment: Appointment = {
    date: '15.06.2024',
    time: '10:30',
    location: 'Hospital',
    purpose: 'Consultation',
    waitingArea: 'Waiting Room 1',
    queueTicket: 'Q-001'
}

export { appointment }
export type { Appointment }