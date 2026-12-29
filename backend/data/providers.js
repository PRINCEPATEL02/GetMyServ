const rows = [
  ['Sharma Electricals', 'Electrician', 'Ahmedabad', 'Home wiring, switchboard repair and fan installation.'],
  ['BrightLine Power Works', 'Electrician', 'Surat', 'Lighting setup and electrical fault checks.'],
  ['FlowFix Plumbing', 'Plumber', 'Vadodara', 'Leak repair, tap fitting and drain cleaning.'],
  ['Patel Pipe Care', 'Plumber', 'Ahmedabad', 'Bathroom fittings and water tank connections.'],
  ['FreshNest Cleaning', 'Cleaning', 'Surat', 'Deep cleaning for homes and small offices.'],
  ['SparkleHome Services', 'Cleaning', 'Rajkot', 'Kitchen, sofa and bathroom cleaning.'],
  ['CoolAir Care', 'AC Repair', 'Ahmedabad', 'AC servicing, gas refill and installation.'],
  ['Frost Point AC', 'AC Repair', 'Vadodara', 'Cooling problems and seasonal AC maintenance.'],
  ['WoodCraft Carpentry', 'Carpenter', 'Rajkot', 'Custom shelves, doors and furniture repair.'],
  ['Mistry Wood Works', 'Carpenter', 'Surat', 'Modular furniture assembly and fitting.'],
];

export const providers = rows.map(([name, category, city, description], index) => ({
  id: index + 1, name, category, city, description,
}));
