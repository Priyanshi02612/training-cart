export const getLocation = (setPosition, setGettingLocation) => {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await response.json();

          setPosition((prev) => ({
            ...prev,
            city:
              data.address.city ||
              data.address.state_district ||
              'Not Available',
            area: data.address.town || data.address.village || 'Not Available',
            state: data.address.state || 'Not Available',
            country: data.address.country || 'Not Available',
            pincode: data.address.postcode || 'Not Available',
          }));
        } catch (error) {
          console.error('Error fetching location data:', error);
        } finally {
          setGettingLocation(false);
        }
      },
      (error) => {
        console.error(error);
        setGettingLocation(false);
      }
    );
  } else {
    console.log('Geolocation is not available in your browser.');
    setGettingLocation(false);
  }
};
