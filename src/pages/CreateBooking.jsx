import BookingForm from '../features/bookings/BookingForm';
import Heading from '../ui/Heading';

function CreateBooking() {
  return (
    <>
      <Heading as="h1">Create a new booking</Heading>
      <BookingForm />
    </>
  );
}

export default CreateBooking;
