/* Word of Mouth — placeholder directory data.
   Every listing is a clearly labeled EXAMPLE. None of these are real businesses.
   Replace this file later with Houston's seed list. Keep example: true off real rows. */
(function (root) {
  "use strict";

  var CATEGORIES = [
    { id: "barbershops", label: "Barbershops" },
    { id: "salons", label: "Salons" },
    { id: "restaurants", label: "Restaurants" },
    { id: "mechanics", label: "Mechanics" },
    { id: "shops", label: "Shops" },
    { id: "truck-stops", label: "Truck stops / Diners" }
  ];

  /* Approximate Birmingham-area coordinates, for map layout only. */
  var PLACES = [
    {
      id: "ex-barbershop-01",
      name: "Example Barbershop",
      category: "barbershops",
      neighborhood: "Downtown",
      address: "100 Example Street, Birmingham, AL",
      lat: 33.5124,
      lng: -86.8147,
      phone: "205-555-0101",
      blurb: "Placeholder listing used to test the directory layout.",
      note: "EXAMPLE only. Not a real business.",
      verified: true,
      vouchCount: 8,
      example: true
    },
    {
      id: "ex-salon-01",
      name: "Example Salon",
      category: "salons",
      neighborhood: "Avondale",
      address: "200 Example Avenue, Birmingham, AL",
      lat: 33.5256,
      lng: -86.7732,
      phone: "205-555-0102",
      blurb: "Placeholder salon for filter and card styling.",
      note: "EXAMPLE only. Not a real business.",
      verified: false,
      vouchCount: 2,
      example: true
    },
    {
      id: "ex-restaurant-01",
      name: "Example Restaurant",
      category: "restaurants",
      neighborhood: "Downtown",
      address: "300 Example Boulevard, Birmingham, AL",
      lat: 33.5178,
      lng: -86.8021,
      phone: "205-555-0103",
      blurb: "Placeholder kitchen so the restaurant filter has something to show.",
      note: "EXAMPLE only. Not a real business.",
      verified: true,
      vouchCount: 14,
      example: true
    },
    {
      id: "ex-mechanics-01",
      name: "Example Mechanics",
      category: "mechanics",
      neighborhood: "North Birmingham",
      address: "400 Example Road, Birmingham, AL",
      lat: 33.5492,
      lng: -86.8295,
      phone: "205-555-0104",
      blurb: "Placeholder shop for the mechanics category.",
      note: "EXAMPLE only. Not a real business.",
      verified: false,
      vouchCount: 0,
      example: true
    },
    {
      id: "ex-shop-01",
      name: "Example Shop",
      category: "shops",
      neighborhood: "Five Points South",
      address: "500 Example Lane, Birmingham, AL",
      lat: 33.4998,
      lng: -86.7968,
      phone: "205-555-0105",
      blurb: "Placeholder retail listing for the shops filter.",
      note: "EXAMPLE only. Not a real business.",
      verified: true,
      vouchCount: 5,
      example: true
    },
    {
      id: "ex-truckstop-01",
      name: "Example Truck Stop",
      category: "truck-stops",
      neighborhood: "I-20 / I-59 corridor",
      address: "600 Example Interstate Frontage, Birmingham, AL",
      lat: 33.4455,
      lng: -86.9310,
      phone: "205-555-0106",
      blurb: "Placeholder truck stop, standing in for later seed data from the road.",
      note: "EXAMPLE only. Not a real business.",
      verified: true,
      vouchCount: 11,
      example: true
    },
    {
      id: "ex-diner-01",
      name: "Example Diner",
      category: "truck-stops",
      neighborhood: "East Lake",
      address: "700 Example Highway, Birmingham, AL",
      lat: 33.5621,
      lng: -86.7520,
      phone: "205-555-0107",
      blurb: "Placeholder diner in the Truck stops / Diners category.",
      note: "EXAMPLE only. Not a real business.",
      verified: false,
      vouchCount: 3,
      example: true
    }
  ];

  root.WOM = root.WOM || {};
  root.WOM.CATEGORIES = CATEGORIES;
  root.WOM.PLACES = PLACES;
  root.WOM.CITY = { name: "Birmingham, Alabama", lat: 33.5186, lng: -86.8104, zoom: 11 };
})(window);
