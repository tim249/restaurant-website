// Sample restaurant details. Replace these with your real ones.
const restaurantInfo = {
  name: 'Savannah Kitchen',
  address: 'Plot 12, nasymbi Road, Kampala, Uganda',
  phone: '+256 750389913',
  email: 'hello@example.com',
  openingHours: [
    { days: 'Monday – Friday', hours: '11:00 – 22:00' },
    { days: 'Saturday', hours: '10:00 – 23:00' },
    { days: 'Sunday', hours: '10:00 – 20:00' },
  ],
}

// A Google Maps link that searches for the address above.
export const mapLink =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(restaurantInfo.address)

export default restaurantInfo