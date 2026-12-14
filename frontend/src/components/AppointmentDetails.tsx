// Props are properties, values that pass from parent component to child component. A component can receive data, for example:
// AppointmentDetails receives appointment and isCheckedIn 
// App is the parent and AppointmentDetails is the child
// App owns the check-in state and AppointmentDetails receives the state and displays it

// Component should:
// Receive the appointment object and the isCheckedIn state 
// Display appointment date, time, location, and current check-in status. Queue ticket and waiting area appear only after check-in.


import type { Appointment } from '../types'


type AppointmentDetailsProps = {
    appointment: Appointment,
    isCheckedIn: boolean
}

function AppointmentDetails(props: AppointmentDetailsProps) {
    return (
        <section>
            <p>Date: {props.appointment.date}</p>
            <p>Time: {props.appointment.time}</p>
            <p>Location: {props.appointment.location}</p>
            <p>Status: {props.isCheckedIn ? 'Checked In' : 'Not Checked In'}</p>
            {
                props.isCheckedIn ? (
                    <section>
                        <h2>Check-In Successful</h2>
                        <p>Queue Ticket: {props.appointment.queueTicket}</p>
                        <p>Please wait in {props.appointment.waitingArea}</p>
                    </section>
                ) : null
            }
        </section>
    )
}




export default AppointmentDetails