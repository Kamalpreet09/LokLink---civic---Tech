// ---------------------------------------------------------------------------
// DEMO DATA — Locality information
// ---------------------------------------------------------------------------
// This is sample/demo data for prototype purposes only. It is not sourced
// from a live government API. When a real geocoding/open-data API is
// connected, this file's shape should be treated as the contract that
// ExploreLocality.jsx expects — replace the array below with an API call
// that returns objects in the same shape.
// ---------------------------------------------------------------------------

export const localities = [
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    district: 'Chandigarh',
    state: 'Chandigarh (UT)',
    population: '11,55,000',
    area: '114 sq. km',
    administrativeBody: 'Municipal Corporation of Chandigarh',
    governmentType: 'Union Territory Municipal Corporation',
    coordinates: { lat: 30.7333, lng: 76.7794 },
    representatives: [
      { role: 'Member of Parliament', name: 'Sh. Manish Tewari (Demo)' },
      { role: 'Mayor', name: 'Smt. Kanwarjit Kaur Rana (Demo)' },
      { role: 'Deputy Commissioner', name: 'Sh. Vinay Pratap Singh (Demo)' },
    ],
    offices: [
      { name: 'Deputy Commissioner Office', type: 'District Administration', address: 'Sector 17, Chandigarh' },
      { name: 'Municipal Corporation Office', type: 'Local Body', address: 'Sector 17, Chandigarh' },
      { name: 'Estate Office', type: 'Land & Property', address: 'Sector 17, Chandigarh' },
      { name: 'Passport Seva Kendra', type: 'Central Government Service', address: 'Sector 34, Chandigarh' },
    ],
    services: ['Water Supply', 'Electricity', 'Sanitation', 'Property Tax', 'Birth & Death Registration', 'Building Approvals'],
    infrastructure: ['3 Government Hospitals', '2 Bus Terminals', '1 Railway Station', '15+ Government Schools'],
    contacts: [
      { label: 'Municipal Corporation Helpline', value: '0172-2740171' },
      { label: 'Police Control Room', value: '100' },
      { label: 'Water Supply Complaints', value: '0172-2700325' },
    ],
  },
  {
    id: 'amritsar',
    name: 'Amritsar',
    district: 'Amritsar',
    state: 'Punjab',
    population: '11,83,705',
    area: '139 sq. km',
    administrativeBody: 'Municipal Corporation Amritsar',
    governmentType: 'Municipal Corporation',
    coordinates: { lat: 31.6340, lng: 74.8723 },
    representatives: [
      { role: 'Member of Parliament', name: 'Sh. Gurjeet Singh Aujla (Demo)' },
      { role: 'Mayor', name: 'Smt. Karamjit Kaur Rintu (Demo)' },
      { role: 'Deputy Commissioner', name: 'Sh. Ghanshyam Thori (Demo)' },
    ],
    offices: [
      { name: 'Deputy Commissioner Office', type: 'District Administration', address: 'Court Road, Amritsar' },
      { name: 'Municipal Corporation Office', type: 'Local Body', address: 'Town Hall, Amritsar' },
      { name: 'Improvement Trust Office', type: 'Urban Development', address: 'Green Avenue, Amritsar' },
    ],
    services: ['Water Supply', 'Sewerage', 'Sanitation', 'Property Tax', 'Trade Licenses', 'Street Lighting'],
    infrastructure: ['4 Government Hospitals', '1 International Airport', '1 Railway Junction', '20+ Government Schools'],
    contacts: [
      { label: 'Municipal Corporation Helpline', value: '0183-2564001' },
      { label: 'Police Control Room', value: '100' },
      { label: 'Sanitation Complaints', value: '0183-2402360' },
    ],
  },
  {
    id: 'ludhiana',
    name: 'Ludhiana',
    district: 'Ludhiana',
    state: 'Punjab',
    population: '16,18,879',
    area: '159 sq. km',
    administrativeBody: 'Municipal Corporation Ludhiana',
    governmentType: 'Municipal Corporation',
    coordinates: { lat: 30.9010, lng: 75.8573 },
    representatives: [
      { role: 'Member of Parliament', name: 'Sh. Ravneet Singh Bittu (Demo)' },
      { role: 'Mayor', name: 'Sh. Balkar Singh Sandhu (Demo)' },
      { role: 'Deputy Commissioner', name: 'Smt. Sakshi Sawhney (Demo)' },
    ],
    offices: [
      { name: 'Deputy Commissioner Office', type: 'District Administration', address: 'Feroze Gandhi Market, Ludhiana' },
      { name: 'Municipal Corporation Office', type: 'Local Body', address: 'Model Town, Ludhiana' },
      { name: 'Regional Transport Office', type: 'Transport Department', address: 'Ferozepur Road, Ludhiana' },
    ],
    services: ['Water Supply', 'Sewerage', 'Waste Management', 'Property Tax', 'Building Approvals', 'Street Lighting'],
    infrastructure: ['5 Government Hospitals', '1 Domestic Airport', '1 Railway Station', '25+ Government Schools'],
    contacts: [
      { label: 'Municipal Corporation Helpline', value: '0161-2740500' },
      { label: 'Police Control Room', value: '100' },
      { label: 'Water Supply Complaints', value: '0161-2740210' },
    ],
  },
  {
    id: 'delhi',
    name: 'Delhi',
    district: 'New Delhi',
    state: 'Delhi (NCT)',
    population: '3,25,00,000',
    area: '1,484 sq. km',
    administrativeBody: 'Municipal Corporation of Delhi (MCD)',
    governmentType: 'National Capital Territory',
    coordinates: { lat: 28.6139, lng: 77.2090 },
    representatives: [
      { role: 'Chief Minister', name: 'Smt. Atishi (Demo)' },
      { role: 'Mayor, MCD', name: 'Smt. Shelly Oberoi (Demo)' },
      { role: 'Lieutenant Governor', name: 'Sh. V. K. Saxena (Demo)' },
    ],
    offices: [
      { name: 'Delhi Secretariat', type: 'State Administration', address: 'I.P. Estate, New Delhi' },
      { name: 'MCD Civic Centre', type: 'Local Body', address: 'Minto Road, New Delhi' },
      { name: 'Delhi Jal Board Office', type: 'Water Utility', address: 'Karol Bagh, New Delhi' },
    ],
    services: ['Water Supply', 'Sewerage', 'Sanitation', 'Property Tax', 'Building Approvals', 'Public Transport (DTC)'],
    infrastructure: ['Multiple Government Hospitals', '1 International Airport', 'Delhi Metro Network', '1000+ Government Schools'],
    contacts: [
      { label: 'MCD Helpline', value: '155305' },
      { label: 'Police Control Room', value: '100' },
      { label: 'Delhi Jal Board Complaints', value: '1916' },
    ],
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    district: 'Jaipur',
    state: 'Rajasthan',
    population: '30,73,350',
    area: '467 sq. km',
    administrativeBody: 'Jaipur Municipal Corporation',
    governmentType: 'Municipal Corporation',
    coordinates: { lat: 26.9124, lng: 75.7873 },
    representatives: [
      { role: 'Member of Parliament', name: 'Smt. Manju Sharma (Demo)' },
      { role: 'Mayor (Greater)', name: 'Sh. Somya Gurjar (Demo)' },
      { role: 'District Collector', name: 'Smt. Prakriti Chaudhary (Demo)' },
    ],
    offices: [
      { name: 'District Collector Office', type: 'District Administration', address: 'Civil Lines, Jaipur' },
      { name: 'Jaipur Municipal Corporation', type: 'Local Body', address: 'Jyoti Nagar, Jaipur' },
      { name: 'Jaipur Development Authority', type: 'Urban Development', address: 'JDA Bhawan, Jaipur' },
    ],
    services: ['Water Supply', 'Sewerage', 'Waste Management', 'Property Tax', 'Building Approvals', 'Heritage Conservation'],
    infrastructure: ['6 Government Hospitals', '1 International Airport', '1 Railway Junction', '30+ Government Schools'],
    contacts: [
      { label: 'Municipal Corporation Helpline', value: '0141-2744000' },
      { label: 'Police Control Room', value: '100' },
      { label: 'Water Supply Complaints (PHED)', value: '0141-2227555' },
    ],
  },
]

export function searchLocalities(query) {
  if (!query || !query.trim()) return []
  const q = query.trim().toLowerCase()
  return localities.filter(
    (l) =>
      l.name.toLowerCase().includes(q) ||
      l.district.toLowerCase().includes(q) ||
      l.state.toLowerCase().includes(q)
  )
}

export function getLocalityById(id) {
  return localities.find((l) => l.id === id)
}
