import { businessInfo } from '../data/businessInfo';

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(
    message ||
      'Hello Shree Sai Tourism, I would like to enquire about a trip or vehicle rental.'
  );
  return `https://wa.me/${businessInfo.whatsappNumber}?text=${encoded}`;
}

export function buildCallUrl() {
  return `tel:${businessInfo.telLink}`;
}

export function buildMapsDirectionsUrl() {
  const query = encodeURIComponent(
    `${businessInfo.name}, ${businessInfo.address.en}`
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function buildMapsEmbedUrl() {
  const query = encodeURIComponent(
    `${businessInfo.name}, ${businessInfo.address.en}`
  );
  return `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export function formatTripWhatsAppMessage(form) {
  const lines = [
    '*New Trip Enquiry – SHREE SAI TOURISM*',
    `Customer Name: ${form.customerName}`,
    `Mobile Number: ${form.mobileNumber}`,
    `Pickup Location: ${form.pickupLocation}`,
    `Destination: ${form.destination}`,
    `Travel Date: ${form.travelDate}`,
    `Return Date: ${form.returnDate || 'Not specified'}`,
    `Number of Passengers: ${form.passengers}`,
    `Preferred Vehicle: ${form.preferredVehicle || 'Any / Need Suggestion'}`,
    `Additional Requirements: ${form.requirements || 'None'}`,
    '',
    'Please check availability and share the details. Thank you!',
  ];
  return lines.join('\n');
}
