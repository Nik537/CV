import Papa from 'papaparse';
import { User } from '../types';
import { readFileSync } from 'fs';
import path from 'path';

export function parseUsersCSV(filePath: string): User[] {
  try {
    const fileContent = readFileSync(filePath, 'utf-8');
    const result = Papa.parse(fileContent, {
      header: true,
      skipEmptyLines: true,
    });

    const users: User[] = result.data.map((row: any, index: number) => ({
      id: `user-${index + 1}`,
      name: row.name || row.Name || row['Ime'] || 'Unknown',
      company: row.company || row.Company || row['Podjetje'] || 'Unknown',
      city: row.city || row.City || row['Mesto'] || 'Unknown',
      industry: row.industry || row.Industry || row['Panoga'] || 'Unknown',
      email: row.email || row.Email || undefined,
      phone: row.phone || row.Phone || undefined,
      bio: row.bio || row.Bio || undefined,
      avatar: undefined,
    }));

    return users.filter(user => user.name !== 'Unknown');
  } catch (error) {
    console.error('Error parsing CSV:', error);
    return [];
  }
}

// Generate sample data if CSV is not available
export function generateSampleUsers(count: number = 417): User[] {
  const slovenianCities = [
    'Ljubljana', 'Maribor', 'Celje', 'Kranj', 'Koper',
    'Novo mesto', 'Velenje', 'Nova Gorica', 'Ptuj', 'Kamnik'
  ];

  const industries = [
    'Technology', 'Tourism', 'Manufacturing', 'Retail', 'Services',
    'Agriculture', 'Construction', 'Healthcare', 'Education', 'Finance'
  ];

  const firstNames = [
    'Marko', 'Janez', 'Maja', 'Ana', 'Peter', 'Eva', 'Luka', 'Nina',
    'Matej', 'Sara', 'Urban', 'Katja', 'Gregor', 'Tina', 'Miha', 'Anja'
  ];

  const lastNames = [
    'Novak', 'Horvat', 'Kovačič', 'Krajnc', 'Zupančič', 'Potočnik',
    'Kovač', 'Mlakar', 'Kos', 'Vidmar', 'Golob', 'Turk', 'Božič'
  ];

  const users: User[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${firstName} ${lastName}`;
    const city = slovenianCities[Math.floor(Math.random() * slovenianCities.length)];
    const industry = industries[Math.floor(Math.random() * industries.length)];

    users.push({
      id: `user-${i + 1}`,
      name,
      company: `${lastName} ${industry === 'Technology' ? 'Tech' : industry === 'Tourism' ? 'Travel' : 'Group'}`,
      city,
      industry,
      bio: `Entrepreneur in ${industry.toLowerCase()} sector based in ${city}.`,
    });
  }

  return users;
}
